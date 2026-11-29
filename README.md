# PequeExplica (`v0.2.0`)

Skill de código abierto ([agentskills.io](https://agentskills.io)) para agentes de IA que convierte cualquier tema en un **video explicativo animado de ~60 segundos en español para niños** (16:9, 1080p @ 30fps), con gráficos vectoriales en movimiento estilo Kurzgesagt-lite, **6 temas visuales**, **variabilidad creativa por semilla**, personajes/mascotas animadas personalizables (`MichiGol` por defecto), narración neural gratuita y subtítulos tipo karaoke palabra por palabra.

## Características

- **100% en español** con acentos de México (`es-MX`, predeterminado), España (`es-ES`), Colombia (`es-CO`) y Argentina (`es-AR`).
- **Plantillas agnósticas al tema:** las 5 escenas (`HookQuestion`, `AnalogyStage`, `StepDiagram`, `FunFactPop`, `OutroSpark`) funcionan para ciencia, naturaleza, espacio, historia o matemáticas directamente desde `script.json`, con un kit integrado de **22 iconos SVG geométricos** y un slot opcional para ilustraciones SVG personalizadas.
- **6 temas visuales animados:** `sky`, `space`, `nature`, `ocean`, `lab` y `pitch`.
- **Variabilidad creativa determinista (`seed`):** `scripts/creative_brief.py` elige entre **5 arquetipos narrativos** (`detective`, `myth-buster`, `what-if`, `origin-story`, `how-it-works`) con reglas anti-cliché y variaciones visuales reproducibles en Remotion.
- **Pedagogía calibrada por edad:** tres bandas (`5-7`, `8-10` predeterminada y `11-13`) con mapeo automático si indicas una edad exacta (por ejemplo, `7` → `5-7`).
- **CLI multiplataforma sin fricción en Windows (`scripts/remotion_cli.mjs`):** instala `node_modules` automáticamente si faltan, resuelve `cwd` sin `npx --prefix` y detecta Chrome/Edge locales para evitar descargar los ~131 MB de Chrome Headless Shell.
- **Cero APIs de pago:** renderizado determinista con **Remotion** + narración neural con marcas de tiempo por palabra vía **`edge-tts`** + música y efectos procedimentales CC0.
- **Personaje/mascota personalizable:** incluye a **`MichiGol`** por defecto (oculta el balón automáticamente fuera del tema `pitch`), modo `"none"` sin mascota y registro en 1 archivo para mascotas SVG propias.

## Instalación

Compatible con **Antigravity, Claude Code, Cursor y Codex**:

```bash
npx skills add nelsoncardenas/peque-explica
```

O copia la carpeta `peque-explica/` en el directorio de skills de tu agente.

## Requisitos

- **Node.js 18+**
- **`uv`** (recomendado, ejecuta los scripts Python con sus dependencias automáticamente) o **Python 3.10+** con `edge-tts` y `mutagen`.
- Conexión a internet para la síntesis neural con `edge-tts`.

## Uso Rápido

Una vez instalada la skill, pídele a tu agente de IA (en español o inglés) el tema que quieres explicar, la edad del niño y, si lo deseas, el personaje, tema visual o acento:

> *"Usa PequeExplica para crear un video de 60 segundos explicando por qué hacen erupción los volcanes para un niño de 9 años."*

### Ejecutar manualmente (Desarrollo)

```bash
# 1. (Opcional) Generar un brief creativo con semilla
uv run peque-explica/scripts/creative_brief.py --topic "¿Por qué hacen erupción los volcanes?" --age 9

# 2. Generar música de fondo y efectos CC0
uv run peque-explica/scripts/generate_sfx.py --out-dir peque-explica/assets/remotion-template/public/audio

# 3. Generar narración, manifest.json y subtítulos .srt
uv run peque-explica/scripts/generate_audio.py \
  --script peque-explica/assets/remotion-template/src/data/example-volcano-script.json \
  --audio-dir peque-explica/assets/remotion-template/public/audio \
  --manifest-out peque-explica/assets/remotion-template/src/data/manifest.json \
  --srt-out peque-explica/assets/remotion-template/out/por-que-hacen-erupcion-los-volcanes.srt

# 4. Validar TypeScript y capturar fotogramas de QA visual (detecta Chrome/Edge local)
node peque-explica/scripts/remotion_cli.mjs typecheck
node peque-explica/scripts/remotion_cli.mjs qa

# 5. Renderizar el video MP4 final
node peque-explica/scripts/remotion_cli.mjs render
```

## Bandas de Edad

| Banda | Edades mapeadas | Ritmo y enfoque |
| :--- | :--- | :--- |
| `5-7` | `<= 7` | Frases muy cortas, vocabulario concreto, analogías de juego |
| `8-10` *(default)* | `8, 9, 10` | Curiosidad activa, ejemplos cotidianos, 3 pasos claros |
| `11-13` | `>= 11` | Mayor precisión conceptual, datos sorprendentes y reto mental |

## Documentación Interna

- Registro de cambios: [CHANGELOG.md](CHANGELOG.md)
- Definición de la skill: [peque-explica/SKILL.md](peque-explica/SKILL.md)
- Guías de referencia: `peque-explica/references/`
- Plan original (Hito 1): [docs/implementation-plan.md](docs/implementation-plan.md)

---

## English Quick Start

**PequeExplica** (`peque-explica`, v0.2.0) is an open-source [agentskills.io](https://agentskills.io) AI skill that turns any topic into a ~60-second 16:9 Spanish animated explainer video for kids using **Remotion**, **Python `edge-tts`** (free neural Spanish voices + word timestamps), procedural CC0 music/SFX, **6 Kurzgesagt-lite themes**, **22 built-in geometric SVG icons**, **seeded creative variability** (5 narrative archetypes + deterministic visual variation), and customizable animated characters.

Install the skill:

```bash
npx skills add nelsoncardenas/peque-explica
```

## Licencia

[MIT](LICENSE)
