# /// script
# requires-python = ">=3.10"
# dependencies = []
# ///
"""Deterministic seeded creative brief generator for PequeExplica.

Given a topic, age band, and optional integer seed, selects a distinct narrative
archetype, anti-cliché writing guidance, visual theme, and per-scene layout hints
so consecutive videos feel genuinely fresh while remaining 100% reproducible.
"""

from __future__ import annotations

import argparse
import json
import random
import re
import unicodedata
from pathlib import Path
from typing import Any

VALID_BANDS = ("5-7", "8-10", "11-13")
GENERAL_THEMES = ("sky", "space", "nature", "ocean", "lab")
ALL_THEMES = ("sky", "space", "nature", "ocean", "lab", "pitch")

THEME_KEYWORDS: list[tuple[str, tuple[str, ...]]] = [
    ("space", ("planeta", "estrella", "sol", "luna", "galaxia", "espacio", "cohete", "astronauta", "universo", "marte", "orbita", "gravedad")),
    ("ocean", ("mar", "oceano", "ballena", "tiburon", "coral", "pez", "agua", "ola", "submarino", "pulpo", "delfin")),
    ("nature", ("volcan", "planta", "arbol", "selva", "bosque", "animal", "dinosaurio", "abeja", "fotosintesis", "terremoto", "lluvia", "montana", "tierra")),
    ("lab", ("atomo", "electricidad", "iman", "energia", "robot", "computadora", "invento", "microscopio", "quimica", "celula", "circuito", "internet")),
    ("pitch", ("futbol", "gol", "cancha", "balon", "partido", "torneo", "estadio", "deporte")),
]

ARCHETYPES: list[dict[str, Any]] = [
    {
        "id": "detective",
        "name": "Misterio por Resolver",
        "description": "Abre con un enigma o pista intrigante, investiga las causas paso a paso y revela la respuesta como un hallazgo.",
        "hookStyle": "Plantea un misterio concreto que el niño puede observar en el mundo real.",
        "sceneGuidance": {
            "hook": "Presenta el enigma y 2-3 pistas visuales (usa visual.cards o heroIcon). Evita saludos genéricos.",
            "analogy": "Compara una pista cotidiana con el fenómeno real (usa leftValue/rightValue con iconos).",
            "steps": "Muestra 3 pistas/fases numeradas que resuelven el caso (usa visual.steps).",
            "funfact": "Revela un hallazgo inesperado con una cifra o dato memorable (usa factStat + factDetail).",
            "outro": "Cierra el expediente con la idea clave y un mini-enigma de opción múltiple (usa challengeOptions).",
        },
        "avoidCliches": [
            "Evita empezar con '¡Hola campeón!'",
            "Evita usar el título repetido '¡Dato crack!' — usa 'PISTA SECRETA' o 'HALLAZGO TOP'",
            "Evita cerrar con '¡Nos vemos en la cancha!' si el tema no es deportivo",
        ],
    },
    {
        "id": "myth-buster",
        "name": "Mito vs. Realidad",
        "description": "Arranca derribando una creencia común o intuitiva, contrasta mito vs realidad y demuestra cómo ocurre de verdad.",
        "hookStyle": "Lanza una afirmación sorprendente que parece cierta pero tiene truco.",
        "sceneGuidance": {
            "hook": "Plantea la pregunta '¿Verdad o mito?' con una tarjeta clara y directa.",
            "analogy": "Enfrenta 'Lo que parece' (izquierda) contra 'Lo que pasa de verdad' (derecha) con connector='VS'.",
            "steps": "Explica en 3 pasos simples por qué la realidad funciona así (usa visual.steps).",
            "funfact": "Destaca una prueba sorprendente del mundo real (usa factStat + chips).",
            "outro": "Resume la verdad en una frase y lanza un reto rápido de '¿Mito o realidad?'.",
        },
        "avoidCliches": [
            "Evita empezar con '¡Hola campeón!'",
            "Evita frases genéricas como 'Es un súper poder'",
            "Varía las insignias: usa '¿MITO O VERDAD?', 'LA PRUEBA', 'VEREDICTO'",
        ],
    },
    {
        "id": "what-if",
        "name": "¿Qué Pasaría Si...?",
        "description": "Usa un experimento mental imaginativo para explorar consecuencias y deducir la regla científica o lógica.",
        "hookStyle": "Invita al niño a imaginar un escenario imposible o exagerado.",
        "sceneGuidance": {
            "hook": "Abre con 'Imagina que...' y muestra el escenario fantástico con heroIcon y chips.",
            "analogy": "Compara 'Sin esto' vs 'Con esto' para hacer visible la diferencia.",
            "steps": "Recorre la cadena de causa y efecto en 3 pasos claros (usa visual.steps).",
            "funfact": "Comparte un extremo real de la naturaleza o la ciencia que parece de película.",
            "outro": "Deja una pregunta abierta de imaginación para conversar en familia o clase.",
        },
        "avoidCliches": [
            "Evita empezar con '¡Hola campeón!'",
            "Evita repetir 'paso a paso' textualmente — usa 'Primero... luego... y al final...'",
            "Varía las insignias: usa 'IMAGINA ESTO', 'EFECTO DOMINÓ', 'EXTREMO REAL'",
        ],
    },
    {
        "id": "origin-story",
        "name": "Viaje y Aventura",
        "description": "Sigue el recorrido de un elemento o protagonista (una gota, un rayo de luz, una semilla) desde su inicio hasta el final.",
        "hookStyle": "Presenta al protagonista del viaje y su destino sorprendente.",
        "sceneGuidance": {
            "hook": "Presenta el punto de partida del viaje con visual.cards o heroIcon.",
            "analogy": "Compara el viaje con una aventura cotidiana conocida por el niño.",
            "steps": "Muestra 3 paradas del recorrido (Salida → Transformación → Llegada) con visual.steps.",
            "funfact": "Cuenta cuánto dura, qué tan lejos llega o un récord real del viaje.",
            "outro": "Resume el recorrido en una línea y reta al niño a encontrar la siguiente parada.",
        },
        "avoidCliches": [
            "Evita empezar con '¡Hola campeón!'",
            "Evita tono de libro de texto; narra como un cuento breve y visual",
            "Varía las insignias: usa 'INICIO DEL VIAJE', 'RUTA SECRETA', 'RÉCORD REAL'",
        ],
    },
    {
        "id": "how-it-works",
        "name": "Súper Máquina / Atajo",
        "description": "Desarma un mecanismo, proceso o idea en piezas claras comparando el camino difícil con el truco inteligente.",
        "hookStyle": "Plantea un problema práctico que necesita una solución ingeniosa.",
        "sceneGuidance": {
            "hook": "Muestra el reto práctico que queremos resolver (usa visual.cards o groups).",
            "analogy": "Compara el método lento/manual con el mecanismo inteligente.",
            "steps": "Desglosa el funcionamiento en 3 piezas o fases claras (usa visual.steps o groups).",
            "funfact": "Muestra una propiedad oculta o aplicación sorprendente del mismo principio.",
            "outro": "Condensa la regla en una frase memorable y propón un desafío corto.",
        },
        "avoidCliches": [
            "Evita repetir siempre los mismos adjetivos ('mágico', 'súper poder')",
            "Adapta las insignias al tema real en lugar de usar siempre texto genérico",
        ],
    },
]


def normalize_text(text: str) -> str:
    decomposed = unicodedata.normalize("NFKD", text.lower())
    return "".join(ch for ch in decomposed if not unicodedata.combining(ch))


def map_age_to_band(age_input: str | int | None) -> str:
    if age_input is None:
        return "8-10"
    raw = str(age_input).strip()
    if not raw:
        return "8-10"
    if raw in VALID_BANDS:
        return raw
    match = re.search(r"\d+", raw)
    if not match:
        return "8-10"
    age = int(match.group(0))
    if age <= 7:
        return "5-7"
    if age <= 10:
        return "8-10"
    return "11-13"


def infer_theme(topic: str, rng: random.Random, theme_override: str = "auto") -> str:
    if theme_override and theme_override != "auto" and theme_override in ALL_THEMES:
        return theme_override
    norm = normalize_text(topic)
    for theme_id, keywords in THEME_KEYWORDS:
        if any(kw in norm for kw in keywords):
            return theme_id
    return rng.choice(GENERAL_THEMES)


def build_creative_brief(
    topic: str,
    age: str | int | None = None,
    seed: int | None = None,
    theme: str = "auto",
) -> dict[str, Any]:
    resolved_seed = (
        int(seed)
        if seed is not None
        else random.SystemRandom().randint(1, 999_999)
    )
    rng = random.Random(resolved_seed)
    age_band = map_age_to_band(age)
    archetype = rng.choice(ARCHETYPES)
    resolved_theme = infer_theme(topic, rng, theme_override=theme)

    start_right = (resolved_seed % 2) == 0
    scene_hints = []
    for idx, scene_type in enumerate(("hook", "analogy", "steps", "funfact", "outro")):
        mascot_side = "right" if ((idx % 2 == 0) == start_right) else "left"
        scene_hints.append(
            {
                "type": scene_type,
                "mascotSide": mascot_side,
                "layoutVariant": rng.choice((0, 1)),
                "guidance": archetype["sceneGuidance"][scene_type],
            }
        )

    return {
        "topic": topic,
        "ageBand": age_band,
        "seed": resolved_seed,
        "theme": resolved_theme,
        "archetype": archetype["id"],
        "archetypeName": archetype["name"],
        "archetypeDescription": archetype["description"],
        "hookStyle": archetype["hookStyle"],
        "avoidCliches": archetype["avoidCliches"],
        "sceneHints": scene_hints,
    }


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Generate a deterministic seeded creative brief for PequeExplica."
    )
    parser.add_argument("--topic", type=str, required=True, help="Topic in Spanish")
    parser.add_argument("--age", type=str, default="8-10", help="Age or age band (5-7, 8-10, 11-13)")
    parser.add_argument("--seed", type=int, default=None, help="Optional integer seed for reproducibility")
    parser.add_argument("--theme", type=str, default="auto", choices=("auto", *ALL_THEMES))
    parser.add_argument("--out", type=Path, default=None, help="Optional path to save JSON brief")
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    brief = build_creative_brief(
        topic=args.topic,
        age=args.age,
        seed=args.seed,
        theme=args.theme,
    )
    payload = json.dumps(brief, ensure_ascii=False, indent=2) + "\n"
    if args.out:
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(payload, encoding="utf-8")
    print(payload, end="")


if __name__ == "__main__":
    main()
