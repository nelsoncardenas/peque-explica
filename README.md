# PequeExplica

Skill de código abierto ([agentskills.io](https://agentskills.io)) para agentes de IA que convierte cualquier tema en un **video explicativo animado de ~60 segundos en español para niños** (16:9, 1080p @ 30fps), con gráficos vectoriales en movimiento estilo Kurzgesagt-lite, personajes/mascotas animadas personalizables (incluye a **MichiGol** como mascota de ejemplo por defecto), narración neural gratuita y subtítulos tipo karaoke palabra por palabra.

## Características

- **100% en español** con acentos de México (`es-MX`, predeterminado), España (`es-ES`), Colombia (`es-CO`) y Argentina (`es-AR`).
- **Pedagogía calibrada por edad:** tres bandas (`5-7`, `8-10` predeterminada y `11-13`) con mapeo automático si indicas una edad exacta (por ejemplo, `7` → `5-7`).
- **Cero APIs de pago:** renderizado determinista con **Remotion** + narración neural con marcas de tiempo por palabra vía **`edge-tts`** + música y efectos procedimentales CC0.
- **Personaje/mascota personalizable:** puedes pedir el personaje que quieras para tu video (un dinosaurio, un astronauta, un robot, etc.) o usar la mascota de ejemplo incluida (**`MichiGol`**, un gato futbolista en SVG puro con 4 expresiones animadas: `curious`, `happy`, `pointing`, `celebrating`).
- **Subtítulos karaoke uniformes + `.srt`:** cápsula de alto contraste (4–5 palabras) sincronizada al milisegundo.
- **Control de calidad visual integrado:** captura fotogramas intermedios de cada escena antes del render final.

## Instalación

Compatible con **Antigravity, Claude Code, Cursor y Codex**:

```bash
npx skills add nelsoncardenas/peque-explica
```

O copia la carpeta `peque-explica/` en el directorio de skills de tu agente.

## Requisitos

- **Node.js 18+** (en Windows PowerShell con política restringida usa `npm.cmd` y `npx.cmd`).
- **`uv`** (recomendado, ejecuta los scripts Python con sus dependencias automáticamente) o **Python 3.10+** con `edge-tts` y `mutagen`.
- Conexión a internet para la síntesis neural con `edge-tts`.

## Uso Rápido

Una vez instalada la skill, pídele a tu agente de IA (en español o inglés) el tema que quieres explicar, la edad del niño y, si lo deseas, el personaje o acento:

> *"Usa PequeExplica para crear un video de 60 segundos explicando la multiplicación como suma repetida para un niño de 9 años."*

El agente se encargará automáticamente de redactar el guion, generar la narración con marcas de tiempo, crear la música/efectos, validar los fotogramas y renderizar el video final `.mp4` junto con sus subtítulos `.srt`.

### Ejecutar el demo manualmente (Desarrollo)

Si clonaste el repositorio y quieres probar el guion de ejemplo (**"Multiplicación como suma repetida"**, edades `8-10`, `es-MX`) directamente desde la terminal:

```bash
# 1. Instalar dependencias de la plantilla Remotion
cd peque-explica/assets/remotion-template
npm install

# 2. Generar música de fondo y efectos CC0
uv run ../../scripts/generate_sfx.py --out-dir public/audio

# 3. Generar narración, manifest.json y subtítulos .srt
uv run ../../scripts/generate_audio.py \
  --script src/data/demo-script.json \
  --audio-dir public/audio \
  --manifest-out src/data/manifest.json \
  --srt-out out/multiplicacion-como-suma-repetida.srt

# 4. Capturar fotogramas de QA visual (scene-1.png .. scene-5.png)
node ../../scripts/qa_frames.mjs

# 5. Renderizar el video MP4 final
npm run render:demo
```

## Bandas de Edad

| Banda | Edades mapeadas | Ritmo y enfoque |
| :--- | :--- | :--- |
| `5-7` | `<= 7` | Frases muy cortas, vocabulario concreto, analogías de juego |
| `8-10` *(default)* | `8, 9, 10` | Curiosidad activa, ejemplos deportivos/cotidianos, 3 pasos claros |
| `11-13` | `>= 11` | Mayor precisión conceptual, datos sorprendentes y reto mental |

## Documentación Interna

- Plan de implementación original usado para crear esta skill: [docs/implementation-plan.md](docs/implementation-plan.md)
- Definición de la skill: [peque-explica/SKILL.md](peque-explica/SKILL.md)
- Guías de referencia: `peque-explica/references/`

---

## English Quick Start

**PequeExplica** (`peque-explica`) is an open-source [agentskills.io](https://agentskills.io) AI skill that turns any topic into a ~60-second 16:9 Spanish animated explainer video for kids using **Remotion**, **Python `edge-tts`** (free neural Spanish voices + word timestamps), procedural CC0 music/SFX, and customizable animated characters (ships with **MichiGol** as the default example mascot).

Install the skill (or copy `peque-explica/` into your agent's skills directory):

```bash
npx skills add nelsoncardenas/peque-explica
```

Then prompt your agent in Spanish or English:

> *"Usa PequeExplica para crear un video de 60 segundos explicando la multiplicación como suma repetida para un niño de 9 años."*

## Licencia

[MIT](LICENSE)
