---
name: peque-explica
description: Crea videos explicativos animados de ~60 segundos en español para niños (16:9, 1080p) con gráficos vectoriales Kurzgesagt-lite, 6 temas visuales, variabilidad creativa por semilla, personajes/mascotas personalizables (MichiGol por defecto), narración neural gratuita (edge-tts) y subtítulos karaoke. Úsala cuando el usuario pida explicar un tema para niños en video, crear un explicador infantil o usar PequeExplica.
license: MIT
compatibility: Requires Node.js 18+, uv or Python 3.10+ (edge-tts, mutagen), and outbound internet access for edge-tts synthesis.
metadata:
  author: "Nelson Cardenas"
  version: "0.2.0"
  display_name: "PequeExplica"
---

# PequeExplica

Skill para generar videos explicativos animados de ~60 segundos en **español** para niños (16:9, `1920x1080`, 30fps) usando **Remotion**, **Python `edge-tts`**, música/SFX procedimentales CC0, **6 temas visuales Kurzgesagt-lite**, un **motor de variabilidad creativa por semilla** y personajes vectoriales animados personalizables (`MichiGol` por defecto, o cualquier otro personaje/sin mascota).

## Reglas de Edad y Calibración (Leer Primero)

Existen tres bandas predefinidas: **`5-7`**, **`8-10`** *(predeterminada)* y **`11-13`**.

1. **Si el usuario indica una edad exacta** (ej. *"para un niño de 7 años"*), mapea automáticamente a la banda que incluye esa edad:
   - `<= 7` → `5-7`
   - `8, 9, 10` → `8-10`
   - `>= 11` → `11-13`
2. **Si el usuario NO indica la edad**, considera preguntarle brevemente por el rango de edad (`5-7`, `8-10` o `11-13`) cuando estés en modo interactivo. Si ejecutas de forma directa o el usuario no responde, usa **`8-10`** por defecto.
3. Consulta `references/pedagogy-age-bands.md` para ajustar vocabulario, arquetipos narrativos, ritmo y analogías.

## Flujo de Trabajo de 6 Etapas

### 1. Brief Creativo con Semilla y Calibración
Genera primero un brief creativo determinista para evitar videos repetitivos:

```bash
uv run scripts/creative_brief.py --topic "<tema en español>" --age 8-10
```

*(Opcional: pasa `--seed 42` para reproducibilidad exacta o `--theme sky|space|nature|ocean|lab|pitch` para fijar el tema visual.)*

Define a partir del brief:
- **Tema** (en español claro) y **Banda de edad** (`5-7`, `8-10` o `11-13`).
- **Arquetipo narrativo** (`detective`, `myth-buster`, `what-if`, `origin-story` o `how-it-works`) y **semilla (`seed`)**.
- **Tema visual** (`sky`, `space`, `nature`, `ocean`, `lab` o `pitch`).
- **Personaje / mascota** (`michigol` por defecto —oculta automáticamente el balón fuera del tema `pitch`—, `none` para pantalla completa, o un SVG personalizado registrado en `src/components/Mascot.tsx`).
- **Voz y acento español** (predeterminado `es-MX-DaliaNeural`; ver `references/voices-and-audio.md`).

### 2. Guion Pedagógico de 5 Tiempos (130–155 palabras)
Escribe `src/data/<slug>-script.json` (ver ejemplos `src/data/example-volcano-script.json` para temas generales y `src/data/demo-script.json` para matemáticas/agrupación) incluyendo `seed`, `theme`, `mascot` y `archetype` con exactamente 5 escenas (`hook`, `analogy`, `steps`, `funfact`, `outro`):
1. **`hook` (0–6s):** Pregunta, misterio o escenario imaginativo según el arquetipo. Mascota en `curious`.
2. **`analogy` (6–18s):** Comparación visual cotidiana (`leftTitle`/`leftValue`/`leftIcon` vs `rightTitle`/`rightValue`/`rightIcon`). Mascota en `pointing`.
3. **`steps` (18–42s):** Explicación en 2–4 pasos visuales claros (`visual.steps` con `icon`, `title`, `detail`; o `groups`/`itemsPerGroup` para conteo). Mascota en `happy`.
4. **`funfact` (42–52s):** Hallazgo o dato memorable (`factStat`, `factDetail`, `heroIcon`, `chips`; o comparación `compareA`/`compareB`). Mascota en `celebrating`.
5. **`outro` (52–60s):** Idea clave (`takeaway`) + reto o pregunta final (`challengePrompt`, `challengeOptions` o `challengeHint`). Mascota en `celebrating`.

**Reglas no negociables del guion:**
- Solo español natural y cálido; cero jerga sin explicación visual inmediata.
- **Anti-cliché:** sigue el arquetipo del brief creativo; evita repetir siempre `"¡Hola campeón!"`, `"¡Dato crack!"` o `"¡Nos vemos en la cancha!"`.
- Contenido 100% seguro, positivo y apropiado para niños.
- Mantén el total entre **130 y 155 palabras** (~55–65 segundos).

### 3. Audio Primero (Narración + SFX + Marcas de Tiempo)
Asegura que existan los efectos y música CC0 en `public/audio/`:

```bash
uv run scripts/generate_sfx.py --out-dir assets/remotion-template/public/audio
```

Luego sintetiza la narración por escena, el manifiesto de tiempos y el `.srt` *(requiere acceso a internet para `edge-tts`)*:

```bash
uv run scripts/generate_audio.py \
  --script assets/remotion-template/src/data/<slug>-script.json \
  --audio-dir assets/remotion-template/public/audio \
  --manifest-out assets/remotion-template/src/data/manifest.json \
  --srt-out assets/remotion-template/out/<slug>.srt
```

> **Regla de sincronización:** La duración real medida de cada MP3 determina el número exacto de cuadros en Remotion vía `calculateMetadata`. Nunca inventes duraciones fijas.

### 4. Ensamblaje Visual en Remotion (16:9)
- Las 5 primitivas en `assets/remotion-template/src/scenes/` (`HookQuestion`, `AnalogyStage`, `StepDiagram`, `FunFactPop`, `OutroSpark`) funcionan **100% guiadas por datos** desde `script.json` para cualquier tema usando los 22 iconos geométricos de `src/components/Icons.tsx` y los 6 temas de `ThemeBackdrop`.
- Si deseas una ilustración SVG a medida para una escena puntual, regístrala en `src/components/CustomVisualSlot.tsx` y referénciala con `visual.customComponent`.
- Respeta `references/visual-style-guide.md`:
  - **Prohibido usar `transition` de CSS** y **prohibido usar `Math.random()`** (usa `spring()`, `interpolate()` y `src/utils/seed.ts`).
  - **Zona segura de subtítulos:** mantén todo el contenido por encima de `y = 875` (`paddingBottom: 185px`).
  - **Fuentes locales:** `DISPLAY_FONT` (`Fredoka`) y `BODY_FONT` (`Nunito`).

### 5. Control de Calidad Visual Obligatorio (QA)
Usa el helper multiplataforma `scripts/remotion_cli.mjs` (instala `node_modules` si faltan, resuelve `cwd` correctamente en Windows sin `npx --prefix` y detecta Chrome/Edge local para evitar descargar los ~131 MB de Chrome Headless Shell):

```bash
node scripts/remotion_cli.mjs typecheck --template-dir assets/remotion-template
node scripts/remotion_cli.mjs qa --template-dir assets/remotion-template
```

Inspecciona visualmente `out/qa/scene-1.png` hasta `out/qa/scene-5.png`:
- Verifica que el tema visual y la mascota se vean proporcionados y no tapen texto.
- Verifica cero recortes de texto, cero solapamientos y tildes/signos (`á é í ó ú ñ ¿ ¡`) nítidos.
- Verifica que la cápsula karaoke esté centrada y legible abajo.

### 6. Render Final
Renderiza el video final en `out/<slug>.mp4`:

```bash
node scripts/remotion_cli.mjs render --template-dir assets/remotion-template --out out/<slug>.mp4
```

Entrega al usuario las rutas del `.mp4` y `.srt`, la duración final, la semilla/arquetipo usados y un breve resumen del guion.
