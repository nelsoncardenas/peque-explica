---
name: peque-explica
description: Crea videos explicativos animados de ~60 segundos en español para niños (16:9, 1080p) con gráficos vectoriales Kurzgesagt-lite, personajes/mascotas animadas personalizables (incluye MichiGol por defecto), narración neural gratuita (edge-tts) y subtítulos karaoke. Úsala cuando el usuario pida explicar un tema para niños en video, crear un explicador infantil o usar PequeExplica.
license: MIT
compatibility: Requires Node.js 18+, uv or Python 3.10+ (edge-tts, mutagen), and network access for edge-tts synthesis.
metadata:
  author: "Nelson Cardenas"
  version: "0.1.0"
  display_name: "PequeExplica"
---

# PequeExplica

Skill para generar videos explicativos animados de ~60 segundos en **español** para niños (16:9, `1920x1080`, 30fps) usando **Remotion**, **Python `edge-tts`**, música/SFX procedimentales CC0 y personajes vectoriales animados personalizables (la plantilla incluye a **MichiGol** como mascota de ejemplo por defecto, pero puedes crear o sustituirlo por cualquier personaje que pida el usuario).

## Reglas de Edad y Calibración (Leer Primero)

Existen tres bandas predefinidas: **`5-7`**, **`8-10`** *(predeterminada)* y **`11-13`**.

1. **Si el usuario indica una edad exacta** (ej. *"para un niño de 7 años"*), mapea automáticamente a la banda que incluye esa edad:
   - `<= 7` → `5-7`
   - `8, 9, 10` → `8-10`
   - `>= 11` → `11-13`
2. **Si el usuario NO indica la edad**, considera preguntarle brevemente por el rango de edad (`5-7`, `8-10` o `11-13`) cuando estés en modo interactivo. Si ejecutas de forma directa o el usuario no responde, usa **`8-10`** por defecto.
3. Consulta `references/pedagogy-age-bands.md` para ajustar vocabulario, longitud de oración, ritmo y analogías.

## Flujo de Trabajo de 6 Etapas

### 1. Brief y Calibración
Define:
- **Tema** (en español claro).
- **Banda de edad** (`5-7`, `8-10` o `11-13`).
- **Personaje / mascota** (por defecto `MichiGol`, el gato futbolista incluido como ejemplo; si el usuario pide otro personaje —por ejemplo un dinosaurio, astronauta o robot—, diséñalo en SVG limpio siguiendo las 4 expresiones de `references/visual-style-guide.md`).
- **Voz y acento español** (predeterminado `es-MX-DaliaNeural`; ver `references/voices-and-audio.md` para opciones `es-MX`, `es-ES`, `es-CO`, `es-AR`).

### 2. Guion Pedagógico de 5 Tiempos (130–155 palabras)
Escribe `src/data/<slug>-script.json` (siguiendo el esquema de `assets/remotion-template/src/data/demo-script.json`) con exactamente 5 escenas:
1. **`hook` (0–6s):** Pregunta de curiosidad conectada con la vida del niño. Mascota en expresión `curious`.
2. **`analogy` (6–18s):** Analogía cotidiana o deportiva que haga clic inmediato. Mascota en `pointing`.
3. **`steps` (18–42s):** Explicación paso a paso (2–3 pasos visuales claros con números/objetos concretos). Mascota en `happy`.
4. **`funfact` (42–52s):** "¡Dato crack!" sorprendente y memorable. Mascota en `celebrating`.
5. **`outro` (52–60s):** Resumen en una frase + reto rápido para despertar curiosidad. Mascota en `celebrating`.

**Reglas no negociables del guion:**
- Solo español natural y cálido; cero jerga sin explicación visual inmediata.
- Contenido 100% seguro, positivo y apropiado para niños.
- Mantén el total entre **130 y 155 palabras** para que la narración dure ~55–65 segundos.

### 3. Audio Primero (Narración + SFX + Marcas de Tiempo)
Asegura que existan los efectos y música CC0 en `public/audio/`:

```bash
uv run scripts/generate_sfx.py --out-dir assets/remotion-template/public/audio
```

Luego sintetiza la narración por escena, el manifiesto de tiempos y el `.srt`:

```bash
uv run scripts/generate_audio.py \
  --script assets/remotion-template/src/data/demo-script.json \
  --audio-dir assets/remotion-template/public/audio \
  --manifest-out assets/remotion-template/src/data/manifest.json \
  --srt-out assets/remotion-template/out/<slug>.srt
```

> **Regla de sincronización:** La duración real medida de cada MP3 determina el número exacto de cuadros en Remotion vía `calculateMetadata`. Nunca inventes duraciones fijas.

### 4. Ensamblaje Visual en Remotion (16:9)
- Reutiliza las 5 primitivas en `assets/remotion-template/src/scenes/`: `HookQuestion`, `AnalogyStage`, `StepDiagram`, `FunFactPop` y `OutroSpark`.
- Respeta `references/visual-style-guide.md`:
  - **Prohibido usar `transition` de CSS** (usa siempre `spring()` e `interpolate()`).
  - **Zona segura de subtítulos:** mantén todo el contenido de escena por encima de `y = 875` (`paddingBottom: 185px`) para no chocar con `KaraokePill`.
  - **Fuentes locales:** usa `DISPLAY_FONT` (`Fredoka`) y `BODY_FONT` (`Nunito`) desde `src/theme.ts`.

### 5. Control de Calidad Visual Obligatorio (QA)
Antes del render final, valida TypeScript y captura los 5 fotogramas intermedios (en Windows PowerShell con política restringida usa `npm.cmd` / `npx.cmd`):

```bash
npm --prefix assets/remotion-template run typecheck
node scripts/qa_frames.mjs --template-dir assets/remotion-template
```

Inspecciona visualmente `out/qa/scene-1.png` hasta `out/qa/scene-5.png`:
- Verifica que `MichiGol` se vea proporcionado y no tape texto.
- Verifica cero recortes de texto, cero solapamientos y tildes/signos (`á é í ó ú ñ ¿ ¡`) nítidos.
- Verifica que la cápsula karaoke esté centrada y legible abajo.

### 6. Render Final
Renderiza el video final en `out/<slug>.mp4` (en Windows PowerShell usa `npx.cmd`):

```bash
npx --prefix assets/remotion-template remotion render ExplainerVideo out/<slug>.mp4
```
Entrega al usuario las rutas del `.mp4` y `.srt`, la duración final y un breve resumen del guion.
