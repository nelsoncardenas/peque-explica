# ExplicadorParaNiños — Plan de Implementación (Consolidado)

> Documento de referencia oficial para **ExplicadorParaNiños** (`explicador-para-ninos`), una skill de código abierto para agentes de IA que convierte cualquier tema en un video explicativo animado de ~60 segundos en español para niños, con gráficos en movimiento, narración neural y subtítulos tipo karaoke.

---

## 1. Investigación de Arte Previo y Diferenciación

Durante la fase de investigación se analizaron las principales skills y ecosistemas abiertos (`SKILL.md` bajo el estándar [agentskills.io](https://agentskills.io)):

| Proyecto | Motor | Audio y Subtítulos | Enfoque y Limitación |
| :--- | :--- | :--- | :--- |
| **`remotion-dev/skills`** (oficial) | Remotion (React/TS) | Primitivas `@remotion/captions` | Excelente base de animación y subtítulos, pero genérica: no incluye guion, pedagogía ni pipeline de TTS. |
| **`Vincentwei1021/anything2explainer`** | Remotion | `edge-tts` / Kokoro + subtítulos | Pipeline completo de tema a MP4 con barra de capítulos y QC, pero orientado a explicadores técnicos en lienzo oscuro. |
| **`BusyBee3333/animated-explainer-skills`** | SVG/video por código | ElevenLabs | Coreografía vectorial estilo Kurzgesagt y auditoría de solapamientos, pero en inglés, público adulto y TTS de pago. |
| **`Mng-dev-ai/explainer-video`** | HTML/CSS/GSAP + Chromium + FFmpeg | `edge-tts` | Sin APIs de pago, pero menos determinista por cuadro y menos reutilizable que Remotion. |
| **`iart-ai/explainer-video-skills`** y **`vibe-motion/remotion-code-motion-explainer`** | Remotion | Modular / opcional | Tipografía cinética y dirección de animación enfocada en SaaS/tech. |

**Brecha que cubre `ExplicadorParaNiños`:** Combina **pedagogía calibrada por edad infantil**, **estética vectorial cálida estilo Kurzgesagt-lite con mascota propia (`MichiGol`)**, y **narración en español con subtítulos palabra por palabra**, todo sobre un stack **100% gratuito sin llaves de API de pago**.

---

## 2. Decisiones de Diseño Aprobadas

1. **Identidad, Empaquetado y Portabilidad:**
   - Estándar portable [agentskills.io](https://agentskills.io) (`SKILL.md` + `references/` + `scripts/` + `assets/`), instalable vía `npx skills add` y compatible con Antigravity, Claude Code, Cursor y Codex.
   - Nombre de marca: **ExplicadorParaNiños**.
   - Nombre de carpeta y `name` en frontmatter (regla ASCII minúsculas + guiones del estándar): `explicador-para-ninos`.
   - Licencia: **MIT**.
   - Documentación: `README.md` en español con una breve sección *English Quick Start* para descubribilidad en GitHub.
2. **Idioma y Voces:**
   - **Solo español** (acentos de Latinoamérica y España).
   - Voz predeterminada: `es-MX-DaliaNeural` (español latinoamericano neutro).
   - Acentos seleccionables y documentados: México (`es-MX`), España (`es-ES`), Colombia (`es-CO`) y Argentina (`es-AR`), en voces femeninas y masculinas.
3. **Bandas de Edad y Mapeo Inteligente:**
   - Tres bandas predefinidas: **`5-7`**, **`8-10`** (predeterminada) y **`11-13`**.
   - Si el usuario **no especifica edad**, se usa **`8-10`** por defecto, pero la skill instruye al agente a considerar preguntar al usuario por el rango de edad cuando la sesión sea interactiva.
   - Si el usuario especifica una **edad puntual** (por ejemplo, `"7"` o `"para un niño de 7 años"`), se mapea automáticamente a la banda correspondiente (`<= 7 -> 5-7`, `8..10 -> 8-10`, `>= 11 -> 11-13`).
4. **Formato y Stack Tecnológico:**
   - **Solo 16:9 horizontal (`1920×1080`, 30 fps)** para la v1, optimizando claridad para diagramas, analogías lado a lado, YouTube y aulas.
   - **Remotion (React + TypeScript + `@remotion/captions`)** para renderizado determinista cuadro a cuadro.
   - **Python `edge-tts`** (ejecutable con `uv run` y metadatos PEP 723, más `mutagen` para duración exacta de MP3 sin depender de `ffprobe` en PATH).
   - Fuentes redondeadas empaquetadas localmente con `@fontsource/fredoka` y `@fontsource/nunito` (soporte completo de tildes y signos `á é í ó ú ñ ¿ ¡` sin depender de red al renderizar).
5. **Identidad Visual y Mascota (`MichiGol`):**
   - Sistema vectorial geométrico puro en SVG estilo **Kurzgesagt-lite** (cero APIs de generación de imágenes), paletas soleadas y energéticas pensadas para **público infantil masculino (niños)**.
   - **Mascota reutilizable:** **MichiGol**, un encantador gato futbolista geométrico (pelaje naranja atigrado/crema, camiseta celeste y dorada `#10`, tacos/medias deportivas y balón geométrico) con **4 expresiones animadas**: `curious`, `happy`, `pointing` y `celebrating`.
   - Todas las animaciones se impulsan con `spring()` / `interpolate()` de Remotion (sin transiciones CSS).
6. **Audio y Subtítulos:**
   - **Línea de tiempo guiada por audio:** la duración real medida de cada MP3 por escena controla el conteo exacto de cuadros vía `calculateMetadata` (cero desincronización).
   - **Audio ambiental y efectos CC0/procedimentales:** pista musical cálida estilo marimba/kalimba (`bg-music.wav`) con *auto-ducking* bajo la narración (`0.10–0.11` durante voz, `0.22–0.24` en pausas) + efectos ligeros (`sfx-pop.wav`, `sfx-whoosh.wav`, `sfx-chime.wav`).
   - **Subtítulos karaoke uniformes:** cápsula redondeada de alto contraste fija en la parte inferior central mostrando **4–5 palabras** a la vez con resaltado dorado en la palabra activa (`@remotion/captions`), más exportación de archivo `.srt`.

---

## 3. Flujo de Trabajo de 6 Etapas (~60s / ~1,800 cuadros @ 30fps)

1. **Brief y Calibración de Edad:** Resolver tema, banda de edad (`5-7` / `8-10` / `11-13`) y acento español.
2. **Guion Pedagógico de 5 Tiempos (130–155 palabras):**
   - `0–6s` **Gancho (`hook`):** pregunta de curiosidad.
   - `6–18s` **Analogía (`analogy`):** comparación con algo cotidiano.
   - `18–42s` **Cómo Funciona (`steps`):** explicación visual paso a paso.
   - `42–52s` **Dato Crack (`funfact`):** dato sorprendente y memorable.
   - `52–60s` **Cierre y Reto (`outro`):** resumen en una frase + reto rápido para despertar curiosidad.
3. **Síntesis de Audio y Marcas de Tiempo (`scripts/generate_audio.py`):** Genera un `.mp3` por escena con `edge-tts` (`boundary="WordBoundary"`), mide duración exacta con `mutagen`, produce `manifest.json` y exporta `.srt`.
4. **Ensamblaje en Remotion:** Compone las 5 plantillas reutilizables (`HookQuestion`, `AnalogyStage`, `StepDiagram`, `FunFactPop`, `OutroSpark`), `MichiGol`, `KaraokePill`, `PitchBackdrop` y mezcla de audio con *ducking*.
5. **Control de Calidad Visual (`scripts/qa_frames.mjs`):** Renderiza 1 fotograma PNG por escena (`out/qa/scene-1.png` .. `scene-5.png`) y verifica visualmente que no existan solapamientos, recortes de texto ni colisiones con la cápsula de subtítulos.
6. **Render Final:** `remotion render ExplainerVideo out/<slug>.mp4` junto con `out/<slug>.srt`.

---

## 4. Estructura del Repositorio

```text
video_explainer/
├── docs/
│   └── implementation-plan.md
├── LICENSE
├── README.md
├── .gitignore
└── explicador-para-ninos/
    ├── SKILL.md
    ├── references/
    │   ├── pedagogy-age-bands.md
    │   ├── visual-style-guide.md
    │   └── voices-and-audio.md
    ├── scripts/
    │   ├── generate_audio.py
    │   ├── generate_sfx.py
    │   ├── qa_frames.mjs
    │   └── test_skill.py
    └── assets/
        └── remotion-template/
            ├── package.json
            ├── tsconfig.json
            ├── remotion.config.ts
            ├── public/audio/
            ├── src/
            │   ├── index.ts
            │   ├── Root.tsx
            │   ├── ExplainerVideo.tsx
            │   ├── types.ts
            │   ├── theme.ts
            │   ├── data/
            │   │   ├── demo-script.json
            │   │   └── manifest.json
            │   ├── components/
            │   │   ├── MichiGol.tsx
            │   │   ├── KaraokePill.tsx
            │   │   ├── SoccerBall.tsx
            │   │   ├── PitchBackdrop.tsx
            │   │   └── SceneWrapper.tsx
            │   └── scenes/
            │       ├── HookQuestion.tsx
            │       ├── AnalogyStage.tsx
            │       ├── StepDiagram.tsx
            │       ├── FunFactPop.tsx
            │       └── OutroSpark.tsx
            └── out/
                ├── qa/
                ├── multiplicacion-como-suma-repetida.mp4
                └── multiplicacion-como-suma-repetida.srt
```

---

## 5. Alcance del Hito 1 (Milestone 1 — Definición de Hecho)

El **Hito 1** se considera completado cuando:
- [x] Existe `docs/implementation-plan.md`, `LICENSE` (MIT), `README.md` y `.gitignore`.
- [ ] Existe la skill completa `explicador-para-ninos/SKILL.md` válida según `agentskills.io` + las 3 guías en `references/`.
- [ ] Funcionan `scripts/generate_audio.py`, `scripts/generate_sfx.py` y `scripts/qa_frames.mjs`.
- [ ] Está completa la plantilla Remotion 16:9 con `MichiGol` (4 expresiones), las 5 escenas reutilizables, `KaraokePill`, `PitchBackdrop` y mezcla de audio con *ducking*.
- [ ] Pasan las pruebas automatizadas (`test_skill.py` + `tsc --noEmit`).
- [ ] Pasa el QA visual inspeccionando los 5 PNG intermedios (`scene-1.png` .. `scene-5.png`) sin solapamientos ni recortes.
- [ ] Se genera el video demo completo de ~60 segundos: **`"Multiplicación como suma repetida"`** (edades `8-10`, voz `es-MX-DaliaNeural`) en `out/multiplicacion-como-suma-repetida.mp4` y `out/multiplicacion-como-suma-repetida.srt`.

---

## 6. Hoja de Ruta Futura (Fuera del Hito 1)
- **Hito 2:** Catálogo ampliado de ilustraciones SVG temáticas (ciencia, espacio, naturaleza, historia) y perfiles visuales opcionales.
- **Hito 3:** Soporte opcional 9:16 vertical, proveedor TTS offline (Kokoro + WhisperX) y paquete de ejemplos en las 3 bandas de edad (`5-7`, `8-10`, `11-13`).
