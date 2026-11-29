# Changelog

All notable changes to **PequeExplica** (`peque-explica`) are documented in this file.

## [0.2.0] - 2026-11-29

### Added
- **Topic-agnostic scene templates:** Decoupled `HookQuestion`, `AnalogyStage`, `StepDiagram`, `FunFactPop`, and `OutroSpark` from the soccer/math demo so any topic renders cleanly from `script.json` (while preserving backward-compatible math/grouping mode for `demo-script.json`).
- **22-icon Kurzgesagt-lite SVG kit** (`src/components/Icons.tsx`) for science, space, nature, ocean, math, and everyday topics.
- **6 visual themes & animated backdrops** (`sky`, `space`, `nature`, `ocean`, `lab`, `pitch`) via `ThemeBackdrop.tsx`, with `PitchBackdrop.tsx` preserved as a backward-compatible wrapper.
- **Mascot registry (`src/components/Mascot.tsx`) & custom visual slot (`src/components/CustomVisualSlot.tsx`):** `MichiGol` remains the default mascot (automatically hiding its soccer ball outside the `pitch` theme), with `"none"` mode and 1-file custom SVG extension hooks.
- **Seeded creative variability engine:**
  - `scripts/creative_brief.py`: deterministic seeded generator selecting from 5 distinct narrative archetypes (`detective`, `myth-buster`, `what-if`, `origin-story`, `how-it-works`), anti-cliché writing guidance, topic-aware themes, and layout hints.
  - `src/utils/seed.ts`: pure deterministic PRNG (`mulberry32` + FNV-1a) driving mascot side, layout variants, and accent rotations inside Remotion.
- **Cross-platform Remotion CLI (`scripts/remotion_cli.mjs`):** Unified `doctor`, `setup`, `typecheck`, `qa`, and `render` helper that auto-installs missing `node_modules`, handles Windows `cwd`/`npm.cmd`/`npx.cmd` without `npx --prefix`, and auto-detects local Chrome/Edge/Chromium to skip the ~131 MB Chrome Headless Shell download.
- **Non-math example script:** `src/data/example-volcano-script.json` (*"¿Por qué hacen erupción los volcanes?"* with `nature` theme and `detective` archetype).

### Changed
- `scripts/generate_audio.py`: preserves `seed`, `theme`, `mascot`, `archetype`, and per-scene layout hints in `manifest.json`, and provides clearer diagnostics when `edge-tts` fails due to network/sandbox restrictions.
- `scripts/qa_frames.mjs`: delegates to `remotion_cli.mjs` for browser auto-detection and `--manifest` support while remaining backward-compatible.
- Updated `SKILL.md`, `README.md`, and `references/*.md` for v0.2.0.

## [0.1.0] - 2026-03-01

### Added
- Initial release of PequeExplica: 6-stage pipeline, 3 Spanish age bands (`5-7`, `8-10`, `11-13`), `edge-tts` WordBoundary karaoke captions + `.srt`, procedural CC0 music/SFX with auto-ducking, `MichiGol` mascot, QA frame capture, and the *"Multiplicación como suma repetida"* demo.
