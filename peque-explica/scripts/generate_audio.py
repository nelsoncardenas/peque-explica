# /// script
# requires-python = ">=3.10"
# dependencies = [
#   "edge-tts>=7.0.0",
#   "mutagen>=1.47.0",
# ]
# ///
"""Generate per-scene Spanish narration MP3s, word-level captions, manifest.json, and .srt."""

from __future__ import annotations

import argparse
import asyncio
import json
import math
import re
import sys
from pathlib import Path
from typing import Any

DEFAULT_VOICE = "es-MX-DaliaNeural"
DEFAULT_FPS = 30
VALID_BANDS = ("5-7", "8-10", "11-13")

AGE_BAND_RATES = {
    "5-7": "-4%",
    "8-10": "+4%",
    "11-13": "+6%",
}


def derive_seed(slug: str) -> int:
    """Deterministic FNV-1a 32-bit unsigned hash matching src/utils/seed.ts."""
    h = 0x811C9DC5
    for ch in slug or "peque-explica":
        h ^= ord(ch)
        h = (h * 0x01000193) & 0xFFFFFFFF
    return h


def map_age_to_band(age_input: str | int | None) -> str:
    """Map an explicit age or band string to one of ('5-7', '8-10', '11-13')."""
    if age_input is None:
        return "8-10"

    raw = str(age_input).strip()
    if not raw:
        return "8-10"
    if raw in VALID_BANDS:
        return raw

    match = re.search(r"\d+", raw)
    if not match:
        return "8-10"

    age = int(match.group(0))
    if age <= 7:
        return "5-7"
    if age <= 10:
        return "8-10"
    return "11-13"


def format_srt_time(ms: float) -> str:
    total_ms = max(0, int(round(ms)))
    hours = total_ms // 3_600_000
    minutes = (total_ms % 3_600_000) // 60_000
    seconds = (total_ms % 60_000) // 1_000
    millis = total_ms % 1_000
    return f"{hours:02d}:{minutes:02d}:{seconds:02d},{millis:03d}"


def build_fallback_captions(text: str, duration_ms: float) -> list[dict[str, Any]]:
    words = [w for w in text.strip().split() if w]
    if not words:
        return []
    weights = [max(2, len(re.sub(r"[^\wáéíóúüñÁÉÍÓÚÜÑ]", "", w))) for w in words]
    total_weight = sum(weights)
    cursor = 0.0
    captions: list[dict[str, Any]] = []
    for idx, (word, weight) in enumerate(zip(words, weights)):
        seg_ms = (weight / total_weight) * duration_ms
        start_ms = round(cursor, 2)
        end_ms = round(min(duration_ms, cursor + seg_ms), 2)
        captions.append(
            {
                "text": word if idx == 0 else f" {word}",
                "startMs": start_ms,
                "endMs": max(start_ms + 40.0, end_ms),
                "timestampMs": start_ms,
                "confidence": None,
            }
        )
        cursor += seg_ms
    return captions


def build_srt(captions: list[dict[str, Any]], words_per_cue: int = 5) -> str:
    if not captions:
        return ""
    lines: list[str] = []
    cue_idx = 1
    for i in range(0, len(captions), words_per_cue):
        chunk = captions[i : i + words_per_cue]
        start_ms = chunk[0]["startMs"]
        end_ms = chunk[-1]["endMs"]
        text = "".join(c["text"] for c in chunk).strip()
        if not text:
            continue
        lines.append(str(cue_idx))
        lines.append(f"{format_srt_time(start_ms)} --> {format_srt_time(end_ms)}")
        lines.append(text)
        lines.append("")
        cue_idx += 1
    return "\n".join(lines).strip() + "\n"


async def synthesize_scene(
    text: str, voice: str, rate: str, mp3_path: Path
) -> tuple[float, list[dict[str, Any]]]:
    import edge_tts
    from mutagen.mp3 import MP3

    communicate = edge_tts.Communicate(
        text=text, voice=voice, rate=rate, boundary="WordBoundary"
    )
    audio_bytes = bytearray()
    word_events: list[dict[str, Any]] = []

    try:
        async for chunk in communicate.stream():
            chunk_type = chunk.get("type")
            if chunk_type == "audio":
                audio_bytes.extend(chunk["data"])
            elif chunk_type == "WordBoundary":
                offset_ms = round(chunk["offset"] / 10_000.0, 2)
                dur_ms = round(chunk["duration"] / 10_000.0, 2)
                word_text = str(chunk["text"]).strip()
                if not word_text:
                    continue
                word_events.append(
                    {
                        "text": word_text if not word_events else f" {word_text}",
                        "startMs": offset_ms,
                        "endMs": round(offset_ms + max(dur_ms, 60.0), 2),
                        "timestampMs": offset_ms,
                        "confidence": 1.0,
                    }
                )
    except Exception as exc:
        raise RuntimeError(
            f"edge-tts failed to synthesize {mp3_path.name} (voice={voice}). "
            "PequeExplica requires outbound internet access for edge-tts; if you are "
            "running inside a network-restricted sandbox, re-run with network access enabled. "
            f"Original error: {exc}"
        ) from exc

    mp3_path.parent.mkdir(parents=True, exist_ok=True)
    mp3_path.write_bytes(bytes(audio_bytes))

    audio_info = MP3(str(mp3_path))
    duration_ms = round(audio_info.info.length * 1000.0, 2)

    if not word_events:
        print(
            f"[warn] No WordBoundary events returned for {mp3_path.name}; using proportional fallback.",
            file=sys.stderr,
        )
        word_events = build_fallback_captions(text, duration_ms)

    return duration_ms, word_events


async def generate_all(
    script_path: Path,
    audio_dir: Path,
    manifest_out: Path,
    srt_out: Path,
    voice_override: str | None,
    rate_override: str | None,
    fps: int,
) -> dict[str, Any]:
    script_data = json.loads(script_path.read_text(encoding="utf-8"))
    age_band = map_age_to_band(script_data.get("ageBand") or script_data.get("age"))
    voice = voice_override or script_data.get("voice") or DEFAULT_VOICE
    rate = rate_override or script_data.get("rate") or AGE_BAND_RATES[age_band]
    scenes_in = script_data["scenes"]
    slug = script_data["slug"]
    seed = script_data.get("seed")
    if seed is None:
        seed = derive_seed(slug)

    audio_dir.mkdir(parents=True, exist_ok=True)
    manifest_scenes: list[dict[str, Any]] = []
    global_captions: list[dict[str, Any]] = []
    cursor_frame = 0

    for idx, scene in enumerate(scenes_in):
        scene_num = idx + 1
        mp3_filename = f"scene-{scene_num}.mp3"
        mp3_path = audio_dir / mp3_filename

        duration_ms, local_captions = await synthesize_scene(
            text=scene["narration"],
            voice=voice,
            rate=rate,
            mp3_path=mp3_path,
        )

        lead_in_ms = 250
        tail_pad_ms = 900 if idx == len(scenes_in) - 1 else 450
        lead_in_frames = round((lead_in_ms / 1000.0) * fps)
        scene_total_ms = lead_in_ms + duration_ms + tail_pad_ms
        duration_in_frames = math.ceil((scene_total_ms / 1000.0) * fps)

        scene_start_ms = (cursor_frame / fps) * 1000.0
        narration_start_ms = scene_start_ms + (lead_in_frames / fps) * 1000.0

        shifted_captions: list[dict[str, Any]] = []
        for cap in local_captions:
            g_start = round(narration_start_ms + cap["startMs"], 2)
            g_end = round(narration_start_ms + cap["endMs"], 2)
            text_val = cap["text"]
            if not global_captions:
                text_val = text_val.lstrip()
            elif not text_val.startswith(" "):
                text_val = f" {text_val}"
            item = {
                "text": text_val,
                "startMs": g_start,
                "endMs": g_end,
                "timestampMs": g_start,
                "confidence": cap["confidence"],
            }
            shifted_captions.append(item)
            global_captions.append(item)

        scene_entry: dict[str, Any] = {
            "id": scene["id"],
            "type": scene["type"],
            "title": scene["title"],
            "narration": scene["narration"],
            "mascotExpression": scene.get("mascotExpression", "happy"),
            "audioFile": f"audio/{mp3_filename}",
            "audioDurationMs": duration_ms,
            "leadInFrames": lead_in_frames,
            "startFrame": cursor_frame,
            "durationInFrames": duration_in_frames,
            "visual": scene.get("visual", {}),
            "captions": shifted_captions,
        }
        if "mascotSide" in scene:
            scene_entry["mascotSide"] = scene["mascotSide"]
        if "layoutVariant" in scene:
            scene_entry["layoutVariant"] = scene["layoutVariant"]

        manifest_scenes.append(scene_entry)
        cursor_frame += duration_in_frames

    total_duration_sec = round(cursor_frame / fps, 2)
    manifest: dict[str, Any] = {
        "topic": script_data["topic"],
        "slug": slug,
        "ageBand": age_band,
        "voice": voice,
        "rate": rate,
        "fps": fps,
        "width": 1920,
        "height": 1080,
        "totalDurationInFrames": cursor_frame,
        "totalDurationSec": total_duration_sec,
        "seed": seed,
        "scenes": manifest_scenes,
        "captions": global_captions,
    }
    for opt_key in ("theme", "mascot", "archetype"):
        if opt_key in script_data and script_data[opt_key] is not None:
            manifest[opt_key] = script_data[opt_key]

    manifest_out.parent.mkdir(parents=True, exist_ok=True)
    manifest_out.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    srt_out.parent.mkdir(parents=True, exist_ok=True)
    srt_out.write_text(build_srt(global_captions, words_per_cue=5), encoding="utf-8")

    print(
        f"[ok] Synthesized {len(manifest_scenes)} scenes ({total_duration_sec:.2f}s / {cursor_frame} frames) "
        f"-> {manifest_out} & {srt_out}"
    )
    return manifest


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Synthesize Spanish edge-tts narration, manifest.json, and .srt."
    )
    parser.add_argument("--script", type=Path, required=True)
    parser.add_argument("--audio-dir", type=Path, required=True)
    parser.add_argument("--manifest-out", type=Path, required=True)
    parser.add_argument("--srt-out", type=Path, required=True)
    parser.add_argument("--voice", type=str, default=None)
    parser.add_argument("--rate", type=str, default=None)
    parser.add_argument("--fps", type=int, default=DEFAULT_FPS)
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    asyncio.run(
        generate_all(
            script_path=args.script,
            audio_dir=args.audio_dir,
            manifest_out=args.manifest_out,
            srt_out=args.srt_out,
            voice_override=args.voice,
            rate_override=args.rate,
            fps=args.fps,
        )
    )


if __name__ == "__main__":
    main()
