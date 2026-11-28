# Guía de Estilo Visual (Kurzgesagt-lite)

## 1. Estética General
- **Formato:** 16:9 horizontal (`1920 × 1080`, 30 fps).
- **Estilo:** Vectorial geométrico plano estilo **Kurzgesagt-lite** — formas redondeadas, sombras suaves en capas, alto contraste y energía alegre pensada para niños.
- **Cero imágenes rasterizadas externas:** Todo se dibuja en SVG limpio y componentes React deterministas.

## 2. Paleta de Colores (Estadio Soleado / Aventura)

| Token | Hex | Uso |
| :--- | :--- | :--- |
| `skyTop` | `#1E90FF` | Parte superior del cielo |
| `skyBottom` | `#BFE7FF` | Horizonte luminoso |
| `pitchGreen` | `#2ECC71` | Franja inferior de césped y acentos positivos |
| `pitchDark` | `#1FA358` | Detalles de sombra en césped |
| `gold` | `#FFC83D` | Resaltado karaoke, insignias "¡Dato Crack!", trofeos |
| `orange` | `#FF6B35` | Energía, flechas turbo, detalles de `MichiGol` |
| `navy` | `#13293D` | Texto principal de alto contraste y fondo de `KaraokePill` |
| `cream` | `#FFFDF5` | Tarjetas de contenido limpias |
| `coral` | `#FF5C77` | Acentos cálidos y contrastes |

## 3. Tipografía Local (Sin Dependencia de Red)
- **Títulos y números grandes (`DISPLAY_FONT`):** `Fredoka` (`@fontsource/fredoka`, pesos 500/600/700).
- **Cuerpo y subtítulos (`BODY_FONT`):** `Nunito` (`@fontsource/nunito`, pesos 600/700/800).
- Ambas fuentes incluyen diacríticos completos del español (`á é í ó ú ü ñ ¿ ¡`).

## 4. Rejilla y Zonas Seguras (`1920 × 1080`)
- **Barra de progreso superior:** `y = 28..72` (5 puntos/píldoras de escena).
- **Escenario principal:** `x = 80..1840`, `y = 110..865`.
  - Carril dedicado a `MichiGol`: lateral izquierdo o derecho (~`340px` de ancho) sin solaparse con tarjetas ni ecuaciones.
- **Zona segura de `KaraokePill`:** `y = 895..1046` (`bottom: 34px`, altura ~`96px`). **Ningún elemento de escena debe invadir `y > 875`.**

## 5. Personaje / Mascota (Ejemplo por defecto: `MichiGol`)
- El usuario puede pedir cualquier personaje o mascota para su video (robot, dinosaurio, astronauta, etc.). Como ejemplo listo para usar, la plantilla incluye a **`MichiGol`** (gato naranja atigrado/crema con camiseta `#10` celeste y dorada, medias deportivas y balón geométrico).
- **4 expresiones obligatorias** (para `MichiGol` o cualquier personaje personalizado):
  - `curious`: cabeza ligeramente inclinada, ceja levantada, signo `?` flotante (`HookQuestion`).
  - `pointing`: pata extendida señalando el diagrama (`AnalogyStage`).
  - `happy`: sonrisa amplia y mejillas brillantes (`StepDiagram`).
  - `celebrating`: ambas patas arriba con estrellas doradas (`FunFactPop`, `OutroSpark`).

## 6. Física de Movimiento
- **Nunca uses `transition` de CSS** en Remotion.
- Usa `spring()` con los presets de `src/theme.ts`:
  - `BOUNCY_SPRING`: `{ damping: 12, stiffness: 140, mass: 0.9 }` (entradas divertidas).
  - `SNAPPY_SPRING`: `{ damping: 16, stiffness: 200, mass: 0.8 }` (tarjetas y números).
  - `GENTLE_SPRING`: `{ damping: 20, stiffness: 100, mass: 1.0 }` (fondos y transiciones suaves).
