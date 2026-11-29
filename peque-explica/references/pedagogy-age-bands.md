# Guía Pedagógica por Bandas de Edad y Arquetipos Narrativos

Esta referencia define cómo adaptar el lenguaje, el ritmo, las analogías y la variedad narrativa en **PequeExplica**.

## 1. Mapeo Automático de Edad

| Entrada del usuario | Banda seleccionada | Regla |
| :--- | :--- | :--- |
| Sin edad especificada | `8-10` | Predeterminada (preguntar al usuario si es sesión interactiva) |
| `<= 7` (ej. `4`, `5`, `6`, `7`) | `5-7` | Menores de 5 se ajustan a `5-7` |
| `8`, `9`, `10` | `8-10` | Banda base |
| `>= 11` (ej. `11`, `12`, `13`, `14`) | `11-13` | Mayores de 13 se ajustan a `11-13` |

## 2. Calibración por Banda

### Banda `5-7` (Pequeños Exploradores)
- **Palabras totales:** 110–130 palabras (~55–62s a velocidad `-4%`).
- **Oraciones:** Muy cortas (6–10 palabras). Una sola idea por frase.
- **Vocabulario:** 100% concreto (juguetes, frutas, animales, colores, naturaleza).
- **Analogías:** Juegos físicos o rutinas diarias.
- **Reto final:** Conteo visual simple o pregunta de sí/no.

### Banda `8-10` (Curiosos en Acción — Predeterminada)
- **Palabras totales:** 130–155 palabras (~55–65s a velocidad `+4%`).
- **Oraciones:** Ágiles y claras (8–14 palabras), tono entusiasta y cercano.
- **Vocabulario:** Introduce 1 término clave por video explicado al instante con un ejemplo visual.
- **Analogías:** Vida cotidiana, naturaleza, cocina, videojuegos o deporte (según el tema).
- **Reto final:** Mini-desafío mental o pregunta de opción múltiple resoluble en 5 segundos.

### Banda `11-13` (Mentes Curiosas)
- **Palabras totales:** 145–165 palabras (~55–65s a velocidad `+6%`).
- **Oraciones:** Dinámicas (10–16 palabras) con conexiones causa-efecto explícitas.
- **Vocabulario:** Precisión conceptual (ej. *propiedad conmutativa*, *energía cinética*, *magma vs. lava*) siempre anclada a un diagrama visual.
- **Analogías:** Sistemas del mundo real, tecnología, ciencia o estrategia.
- **Reto final:** Pregunta de transferencia a un escenario nuevo.

## 3. Arquetipos Narrativos y Variabilidad por Semilla (Anti-Cliché)

Para evitar que varios videos seguidos suenen idénticos, ejecuta `uv run scripts/creative_brief.py --topic "<tema>" --age <edad>` (con `--seed` opcional para reproducibilidad). El generador selecciona uno de **5 arquetipos narrativos**:

| Arquetipo (`id`) | Enfoque narrativo | Estilo de apertura y cierre |
| :--- | :--- | :--- |
| **`detective`** | Misterio por resolver con 3 pistas | Abre con un enigma observable; cierra el expediente con pregunta de opción múltiple |
| **`myth-buster`** | Mito vs. realidad (`connector: "VS"`) | Derriba una creencia común; demuestra con pruebas y cierra con veredicto |
| **`what-if`** | Experimento mental (*"¿Qué pasaría si...?"*) | Escenario imaginativo → efecto dominó en 3 pasos → pregunta abierta |
| **`origin-story`** | Viaje y aventura de un protagonista | Sigue el recorrido (salida → transformación → llegada) con un récord real |
| **`how-it-works`** | Súper máquina / atajo inteligente | Contrasta método lento vs. mecanismo ingenioso y desglosa en pasos |

**Reglas anti-cliché:**
- No empieces todos los videos con `"¡Hola campeón!"` ni cierres con `"¡Nos vemos en la cancha!"` si el tema no es deportivo.
- Varía las insignias (`badge`) según el arquetipo y el tema (`CASO SUBTERRÁNEO`, `¿MITO O VERDAD?`, `RUTA DEL MAGMA`, `HALLAZGO TOP`, `EXPEDIENTE CERRADO`, etc.).

## 4. Reglas de Seguridad Infantil
- Cero violencia, miedo, burlas o temas inapropiados.
- Refuerzo positivo: celebra la curiosidad y el esfuerzo, nunca ridiculices errores.
- Español neutro y comprensible en toda Latinoamérica y España (evita modismos muy locales salvo que el usuario pida un acento/región específica).
