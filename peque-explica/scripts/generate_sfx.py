"""Generate clean CC0 procedural background music and SFX WAV files (pure stdlib)."""

from __future__ import annotations

import argparse
import math
import random
import struct
import wave
from pathlib import Path

SAMPLE_RATE = 44100


def write_wav(path: Path, samples: list[float]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for s in samples:
            clamped = max(-0.98, min(0.98, s))
            frames.extend(struct.pack("<h", int(clamped * 32767)))
        wf.writeframes(bytes(frames))


def marimba_note(freq: float, duration: float, amp: float = 0.28) -> list[float]:
    n = int(SAMPLE_RATE * duration)
    out: list[float] = []
    for i in range(n):
        t = i / SAMPLE_RATE
        attack = min(1.0, t / 0.008)
        decay = math.exp(-t * 5.2)
        env = attack * decay
        fundamental = math.sin(2.0 * math.pi * freq * t)
        overtone = 0.25 * math.sin(2.0 * math.pi * (freq * 3.0) * t) * math.exp(-t * 14.0)
        out.append(amp * env * (fundamental + overtone))
    return out


def bass_note(freq: float, duration: float, amp: float = 0.16) -> list[float]:
    n = int(SAMPLE_RATE * duration)
    out: list[float] = []
    for i in range(n):
        t = i / SAMPLE_RATE
        attack = min(1.0, t / 0.02)
        decay = math.exp(-t * 2.2)
        val = math.sin(2.0 * math.pi * freq * t) + 0.15 * math.sin(4.0 * math.pi * freq * t)
        out.append(amp * attack * decay * val)
    return out


def generate_bg_music(duration_sec: float = 68.0) -> list[float]:
    total_samples = int(SAMPLE_RATE * duration_sec)
    buf = [0.0] * total_samples

    # Cheerful C-major pentatonic progression: C - G - Am - F (112 BPM -> 0.5357s/beat)
    beat = 60.0 / 112.0
    chords = [
        (130.81, [261.63, 329.63, 392.00, 523.25, 392.00, 329.63, 440.00, 392.00]),  # C
        (196.00, [392.00, 493.88, 587.33, 493.88, 392.00, 440.00, 493.88, 392.00]),  # G
        (220.00, [440.00, 523.25, 659.25, 523.25, 440.00, 392.00, 329.63, 392.00]),  # Am
        (174.61, [349.23, 440.00, 523.25, 440.00, 349.23, 392.00, 440.00, 523.25]),  # F
    ]

    step_dur = beat * 0.5
    t_cursor = 0.0
    chord_idx = 0
    while t_cursor < duration_sec - 0.5:
        bass_freq, melody = chords[chord_idx % len(chords)]
        start_sample = int(t_cursor * SAMPLE_RATE)
        b_samples = bass_note(bass_freq, beat * 2.0, amp=0.14)
        for i, s in enumerate(b_samples):
            if start_sample + i < total_samples:
                buf[start_sample + i] += s

        for m_idx, freq in enumerate(melody):
            note_start = int((t_cursor + m_idx * step_dur) * SAMPLE_RATE)
            if note_start >= total_samples:
                break
            m_samples = marimba_note(freq, step_dur * 1.4, amp=0.20)
            for i, s in enumerate(m_samples):
                if note_start + i < total_samples:
                    buf[note_start + i] += s

        t_cursor += len(melody) * step_dur
        chord_idx += 1

    # Smooth fade-in (0.8s) and fade-out (1.5s)
    fade_in = int(0.8 * SAMPLE_RATE)
    fade_out = int(1.5 * SAMPLE_RATE)
    for i in range(min(fade_in, total_samples)):
        buf[i] *= i / fade_in
    for i in range(min(fade_out, total_samples)):
        buf[total_samples - 1 - i] *= i / fade_out

    return buf


def generate_pop() -> list[float]:
    duration = 0.13
    n = int(SAMPLE_RATE * duration)
    out: list[float] = []
    phase = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        freq = 320.0 + 640.0 * (t / duration) ** 0.7
        phase += 2.0 * math.pi * freq / SAMPLE_RATE
        env = min(1.0, t / 0.006) * math.exp(-t * 28.0)
        out.append(0.55 * env * math.sin(phase))
    return out


def generate_whoosh() -> list[float]:
    duration = 0.24
    n = int(SAMPLE_RATE * duration)
    rng = random.Random(42)
    out: list[float] = []
    lowpass = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        progress = t / duration
        env = math.sin(math.pi * progress) ** 1.4
        noise = rng.uniform(-1.0, 1.0)
        alpha = 0.08 + 0.18 * math.sin(math.pi * progress)
        lowpass = lowpass + alpha * (noise - lowpass)
        tone = 0.18 * math.sin(2.0 * math.pi * (240.0 + 220.0 * progress) * t)
        out.append(0.45 * env * (lowpass * 1.8 + tone))
    return out


def generate_chime() -> list[float]:
    duration = 0.48
    n = int(SAMPLE_RATE * duration)
    buf = [0.0] * n
    notes = [(523.25, 0.0), (659.25, 0.07), (783.99, 0.14), (1046.50, 0.21)]
    for freq, offset in notes:
        start = int(offset * SAMPLE_RATE)
        tone = marimba_note(freq, duration - offset, amp=0.28)
        for i, s in enumerate(tone):
            if start + i < n:
                buf[start + i] += s
    return buf


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate CC0 procedural music & SFX.")
    parser.add_argument("--out-dir", type=Path, required=True)
    args = parser.parse_args()

    out_dir: Path = args.out_dir
    write_wav(out_dir / "bg-music.wav", generate_bg_music(68.0))
    write_wav(out_dir / "sfx-pop.wav", generate_pop())
    write_wav(out_dir / "sfx-whoosh.wav", generate_whoosh())
    write_wav(out_dir / "sfx-chime.wav", generate_chime())
    print(f"[ok] Generated bg-music.wav, sfx-pop.wav, sfx-whoosh.wav, sfx-chime.wav in {out_dir}")


if __name__ == "__main__":
    main()
