# Voces en Español y Mezcla de Audio

## 1. Voces Curadas de `edge-tts` (Solo Español)

| Región | Voz Femenina | Voz Masculina | Notas |
| :--- | :--- | :--- | :--- |
| **México (Default LatAm)** | `es-MX-DaliaNeural` *(default)* | `es-MX-JorgeNeural` | Muy clara, cálida y natural para niños en toda Latinoamérica |
| **España** | `es-ES-ElviraNeural` | `es-ES-AlvaroNeural` | Dicción nítida, ideal si el usuario pide acento de España |
| **Colombia** | `es-CO-SalomeNeural` | `es-CO-GonzaloNeural` | Tono amable y expresivo |
| **Argentina** | `es-AR-ElenaNeural` | `es-AR-TomasNeural` | Acento rioplatense claro |

## 2. Velocidad Recomendada por Banda de Edad

| Banda | `--rate` sugerido |
| :--- | :--- |
| `5-7` | `-4%` |
| `8-10` | `+4%` |
| `11-13` | `+6%` |

## 3. Reglas de Síntesis (`edge-tts` v7+)
- Invocar siempre `edge_tts.Communicate(text, voice, rate=rate, boundary="WordBoundary")` para recibir marcas de tiempo por palabra.
- Los valores `offset` y `duration` vienen en ticks de 100 nanosegundos (`ms = ticks / 10_000`).
- Medir la duración real del `.mp3` con `mutagen.mp3.MP3` (sin depender de `ffprobe`).

## 4. Música de Fondo y Efectos (CC0 Procedimentales)
Generados por `scripts/generate_sfx.py` (44.1 kHz, 16-bit WAV, licencia MIT/CC0):
- `bg-music.wav`: melodía cálida estilo marimba/kalimba en bucle.
  - **Auto-ducking:** volumen `0.10` mientras hay narración activa; sube suavemente a `0.22` en pausas entre escenas e inicio/cierre.
- `sfx-whoosh.wav`: transición suave al iniciar escenas 2 a 5 (volumen `0.25`).
- `sfx-pop.wav`: énfasis sutil al aparecer elementos clave (volumen `0.28`).
- `sfx-chime.wav`: destello musical en la revelación de "¡Dato Crack!" y el reto final (volumen `0.30`).
