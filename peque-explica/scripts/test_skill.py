"""Automated verification tests for PequeExplica (stdlib unittest)."""

from __future__ import annotations

import importlib.util
import json
import re
import unittest
from pathlib import Path

SKILL_DIR = Path(__file__).resolve().parent.parent
TEMPLATE_DIR = SKILL_DIR / "assets" / "remotion-template"


def load_script_module(script_name: str):
    script_path = SKILL_DIR / "scripts" / script_name
    spec = importlib.util.spec_from_file_location(script_path.stem, script_path)
    assert spec and spec.loader
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


class TestSkillStructure(unittest.TestCase):
    def test_skill_md_frontmatter_version_and_references(self) -> None:
        skill_md = SKILL_DIR / "SKILL.md"
        self.assertTrue(skill_md.exists(), "SKILL.md must exist")
        content = skill_md.read_text(encoding="utf-8")

        m = re.match(r"^---\r?\n(.*?)\r?\n---\r?\n", content, re.DOTALL)
        self.assertIsNotNone(m, "SKILL.md must start with YAML frontmatter")
        fm = m.group(1)

        name_m = re.search(r"^name:\s*(.+)$", fm, re.MULTILINE)
        desc_m = re.search(r"^description:\s*(.+)$", fm, re.MULTILINE)
        ver_m = re.search(r'^\s*version:\s*"?([^"\r\n]+)"?$', fm, re.MULTILINE)
        self.assertIsNotNone(name_m, "Frontmatter must declare name")
        self.assertIsNotNone(desc_m, "Frontmatter must declare description")
        self.assertIsNotNone(ver_m, "Frontmatter must declare metadata.version")

        name = name_m.group(1).strip().strip('"').strip("'")
        desc = desc_m.group(1).strip().strip('"').strip("'")
        version = ver_m.group(1).strip()

        self.assertEqual(name, SKILL_DIR.name, "Skill name must match parent directory")
        self.assertRegex(name, r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
        self.assertLessEqual(len(name), 64)
        self.assertTrue(0 < len(desc) <= 1024)
        self.assertEqual(version, "0.2.0")

        pkg = json.loads((TEMPLATE_DIR / "package.json").read_text(encoding="utf-8"))
        self.assertEqual(pkg["version"], "0.2.0")

        for rel in [
            "references/pedagogy-age-bands.md",
            "references/visual-style-guide.md",
            "references/voices-and-audio.md",
            "scripts/creative_brief.py",
            "scripts/generate_audio.py",
            "scripts/generate_sfx.py",
            "scripts/remotion_cli.mjs",
            "scripts/qa_frames.mjs",
            "assets/remotion-template/src/data/example-volcano-script.json",
        ]:
            self.assertTrue((SKILL_DIR / rel).exists(), f"Missing expected file: {rel}")


class TestAgeMapping(unittest.TestCase):
    def test_map_age_to_band(self) -> None:
        mod = load_script_module("generate_audio.py")
        cases = [
            (None, "8-10"),
            ("", "8-10"),
            (4, "5-7"),
            (5, "5-7"),
            (7, "5-7"),
            ("7", "5-7"),
            ("para un niño de 7 años", "5-7"),
            (8, "8-10"),
            (10, "8-10"),
            ("8-10", "8-10"),
            (11, "11-13"),
            (13, "11-13"),
            (15, "11-13"),
            ("11-13", "11-13"),
        ]
        for inp, expected in cases:
            with self.subTest(inp=inp):
                self.assertEqual(mod.map_age_to_band(inp), expected)


class TestCreativeBrief(unittest.TestCase):
    def test_determinism_and_variability(self) -> None:
        mod = load_script_module("creative_brief.py")
        b1 = mod.build_creative_brief("¿Por qué brillan las estrellas?", age=9, seed=42)
        b2 = mod.build_creative_brief("¿Por qué brillan las estrellas?", age=9, seed=42)
        self.assertEqual(b1, b2)
        self.assertEqual(b1["theme"], "space")
        self.assertEqual(b1["ageBand"], "8-10")
        self.assertEqual(len(b1["sceneHints"]), 5)

        archetypes = set()
        for s in range(1, 20):
            brief = mod.build_creative_brief("Cómo funciona la memoria", age=8, seed=s)
            archetypes.add(brief["archetype"])
            self.assertNotEqual(brief["theme"], "pitch")
        self.assertGreaterEqual(len(archetypes), 3)

    def test_theme_keyword_inference(self) -> None:
        mod = load_script_module("creative_brief.py")
        self.assertEqual(mod.build_creative_brief("Volcanes activos", seed=7)["theme"], "nature")
        self.assertEqual(mod.build_creative_brief("Ballenas en el océano", seed=7)["theme"], "ocean")
        self.assertEqual(mod.build_creative_brief("Cómo viaja la electricidad", seed=7)["theme"], "lab")
        self.assertEqual(mod.build_creative_brief("Torneo de fútbol", seed=7)["theme"], "pitch")


class TestSeedAndExampleScripts(unittest.TestCase):
    def test_derive_seed_and_volcano_script(self) -> None:
        mod = load_script_module("generate_audio.py")
        self.assertEqual(mod.derive_seed("volcanes"), mod.derive_seed("volcanes"))
        self.assertNotEqual(mod.derive_seed("volcanes"), mod.derive_seed("planetas"))

        volcano_path = TEMPLATE_DIR / "src" / "data" / "example-volcano-script.json"
        data = json.loads(volcano_path.read_text(encoding="utf-8"))
        self.assertEqual(len(data["scenes"]), 5)
        self.assertEqual(data["theme"], "nature")
        self.assertEqual(data["archetype"], "detective")
        self.assertIsInstance(data["seed"], int)

        total_words = sum(len(s["narration"].split()) for s in data["scenes"])
        self.assertGreaterEqual(total_words, 120)
        self.assertLessEqual(total_words, 165)


class TestGeneratedAssetsAndManifest(unittest.TestCase):
    def test_manifest_audio_sfx_and_srt(self) -> None:
        manifest_path = TEMPLATE_DIR / "src" / "data" / "manifest.json"
        self.assertTrue(manifest_path.exists(), "manifest.json must be generated first")
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))

        self.assertEqual(len(manifest["scenes"]), 5)
        self.assertEqual(manifest["ageBand"], "8-10")
        self.assertEqual(manifest["width"], 1920)
        self.assertEqual(manifest["height"], 1080)
        self.assertGreaterEqual(manifest["totalDurationSec"], 45.0)
        self.assertLessEqual(manifest["totalDurationSec"], 75.0)
        self.assertGreater(len(manifest["captions"]), 30)

        prev_start = -1.0
        for cap in manifest["captions"]:
            self.assertLessEqual(cap["startMs"], cap["endMs"])
            self.assertGreaterEqual(cap["startMs"], prev_start)
            prev_start = cap["startMs"]

        public_dir = TEMPLATE_DIR / "public"
        for scene in manifest["scenes"]:
            mp3 = public_dir / scene["audioFile"]
            self.assertTrue(mp3.exists() and mp3.stat().st_size > 1000, f"Invalid MP3: {mp3}")
            self.assertGreater(len(scene["captions"]), 0)

        for wav_name in ["bg-music.wav", "sfx-pop.wav", "sfx-whoosh.wav", "sfx-chime.wav"]:
            wav_path = public_dir / "audio" / wav_name
            self.assertTrue(
                wav_path.exists() and wav_path.stat().st_size > 1000,
                f"Missing or empty WAV: {wav_path}",
            )

        srt_path = TEMPLATE_DIR / "out" / f"{manifest['slug']}.srt"
        self.assertTrue(srt_path.exists(), f"Missing SRT: {srt_path}")
        srt_text = srt_path.read_text(encoding="utf-8")
        self.assertRegex(srt_text, r"1\r?\n\d{2}:\d{2}:\d{2},\d{3} --> \d{2}:\d{2}:\d{2},\d{3}")


if __name__ == "__main__":
    unittest.main(verbosity=2)
