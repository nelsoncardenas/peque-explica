# Guía de Estilo Visual (Kurzgesagt-lite)

## 1. Estética General
- **Formato:** 16:9 horizontal (`1920 × 1080`, 30 fps).
- **Estilo:** Vectorial geométrico plano estilo **Kurzgesagt-lite** — formas redondeadas, contornos limpios en `navy` (`#13293D`), sombras sólidas en capas y alto contraste pensado para niños.
- **Cero imágenes rasterizadas externas:** Todo se dibuja en SVG limpio y componentes React deterministas.

## 2. Seis Temas Visuales (`ThemeBackdrop` + `src/theme.ts`)

Selecciona `theme` en `script.json` (o deja que `creative_brief.py` lo elija según el tema y la semilla):

| `theme` | Escenario animado | Ideal para |
| :--- | :--- | :--- |
| **`sky`** | Cielo soleado, nubes suaves y colinas verdes | Temas generales, vida cotidiana, lenguaje |
| **`space`** | Cosmos índigo con estrellas parpadeantes y planeta anillado | Astronomía, física, cohetes, planetas |
| **`nature`** | Cielo luminoso, montañas geométricas y colinas boscosas | Volcanes, biología, clima, animales, plantas |
| **`ocean`** | Rayos de luz submarinos y burbujas ascendentes | Vida marina, ciclo del agua, océanos |
| **`lab`** | Cuadrícula de laboratorio menta/cielo con formas geométricas | Ciencia, electricidad, tecnología, inventos |
| **`pitch`** | Estadio soleado con línea de cancha (demo original) | Deportes, fútbol, juegos de conteo deportivo |

## 3. Kit de 22 Iconos SVG Integrados (`src/components/Icons.tsx`)
Usa cualquier icono por nombre en `script.json` (`icon`, `heroIcon`, `leftIcon`, `rightIcon`, `cards[].icon`, `steps[].icon`):
`soccer-ball`, `star`, `bolt`, `rocket`, `planet`, `volcano`, `flame`, `leaf`, `water`, `atom`, `lightbulb`, `magnifying-glass`, `heart`, `book`, `gear`, `trophy`, `compass`, `dino`, `sparkles`, `question`, `check`, `warning`.

## 4. Escenas Guiadas por Datos y Slot SVG Personalizado
- Todas las escenas (`HookQuestion`, `AnalogyStage`, `StepDiagram`, `FunFactPop`, `OutroSpark`) se renderizan desde `script.json` sin editar TSX.
- Para una ilustración SVG a medida en una escena específica, regístrala en `src/components/CustomVisualSlot.tsx` (`CUSTOM_VISUALS["mi-clave"] = MiComponente`) y pon `"customComponent": "mi-clave"` en `scene.visual`.

## 5. Mascota (`src/components/Mascot.tsx`)
- **`michigol`** *(predeterminada)*: gato geométrico naranja con 4 expresiones (`curious`, `pointing`, `happy`, `celebrating`). Oculta automáticamente el balón de fútbol cuando `theme !== "pitch"`.
- **`none`**: oculta la mascota y expande las tarjetas a ancho completo.
- **Mascota personalizada:** registra tu componente SVG en `CUSTOM_MASCOTS["mi-mascota"]` en `src/components/Mascot.tsx` y declara `"mascot": "mi-mascota"` en `script.json`.

## 6. Tipografía Local, Zonas Seguras y Física Determinista
- **Fuentes locales (sin red):** `DISPLAY_FONT` (`Fredoka`) y `BODY_FONT` (`Nunito`) con soporte completo de `á é í ó ú ü ñ ¿ ¡`.
- **Zona segura de `KaraokePill`:** `y = 895..1046` (`paddingBottom: 185px`). **Ningún elemento de escena debe invadir `y > 875`.**
- **Prohibido `transition` de CSS y `Math.random()`:** usa `spring()` / `interpolate()` y `src/utils/seed.ts` (`createSeededRng`) para que cada fotograma sea 100% determinista.
