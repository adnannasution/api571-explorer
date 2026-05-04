"""Extract Corrosion Atlas figures and relate them to API 571 mechanisms.

The atlas pages used by this project contain one case-history image and a
structured text block.  The PHENOMENON field is used as the primary relation
signal; surrounding fields are used only to disambiguate broad labels such as
"Acid corrosion" and "Stress-corrosion cracking".
"""

from __future__ import annotations

import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

import fitz


PDF_PATH = Path(r"c:\Users\agustinus.pp\Downloads\ARM_Corrosion Atlas.pdf")
PAGE_START = 116
PAGE_END = 792
OUT_DIR = Path("assets/arm-atlas")
OUT_JS = Path("atlasFigures.js")

FIELD_ORDER = [
    "MATERIAL",
    "SYSTEM",
    "PART",
    "PHENOMENON",
    "APPEARANCE",
    "TIME IN SERVICE",
    "ENVIRONMENT",
    "CAUSE",
    "REMEDY",
    "CASE HISTORY",
]


def squash(value: str) -> str:
    return " ".join(value.replace("\u00ad", "").split())


def field(text: str, name: str) -> str:
    if name == "CASE HISTORY":
        match = re.search(r"CASE HISTORY\s+([0-9]{2}(?:\.[0-9]{2})+)", text, flags=re.I)
        return squash(match.group(1)) if match else ""

    try:
        start_index = FIELD_ORDER.index(name)
    except ValueError:
        return ""

    next_labels = FIELD_ORDER[start_index + 1 :]
    if next_labels:
        boundary = "|".join(re.escape(label) for label in next_labels)
        pattern = rf"{re.escape(name)}\s+(.+?)\s+(?:{boundary})"
    else:
        pattern = rf"{re.escape(name)}\s+(.+)$"

    match = re.search(pattern, text, flags=re.I | re.S)
    return squash(match.group(1)) if match else ""


def contains_any(value: str, terms: list[str]) -> bool:
    return any(term in value for term in terms)


def has_non_api_nonmetal_context(value: str) -> bool:
    return any(
        re.search(pattern, value)
        for pattern in [
            r"\bpolypropylene\b",
            r"\bptfe\b",
            r"\brubber\b",
            r"\bplastic\b",
            r"\bconcrete\b",
        ]
    )


def add(ids: list[str], mechanism_id: str) -> None:
    if mechanism_id not in ids:
        ids.append(mechanism_id)


def mechanism_ids_for(phenomenon: str, fields: dict[str, str]) -> list[str]:
    p = phenomenon.lower()
    context = " ".join(fields.values()).lower()
    haystack = f"{p} {context}"
    ids: list[str] = []

    # Non-API 571 or weakly related atlas-only defects.
    if contains_any(
        p,
        [
            "coating failure",
            "material defect",
            "material defects",
            "weld defect",
            "weld defects",
            "diffusion",
            "physicalmechanical",
            "degradation",
            "blooming",
            "sandelin",
            "false brinelling",
            "fretting",
        ],
    ):
        return ids

    if "under insulation" in p:
        add(ids, "cui")

    if "carbon dioxide" in p or "carbonic acid" in p or "sweet corrosion" in p:
        add(ids, "co2-corrosion")

    if "oxygen corrosion" in p:
        add(ids, "boiler-water-condensate-corrosion")

    if "boiler" in haystack and contains_any(p, ["acid corrosion", "alkalinity", "heat-flux", "steam blanketing"]):
        add(ids, "boiler-water-condensate-corrosion")

    if contains_any(
        p,
        [
            "acid corrosion",
            "acid attack",
            "dew-point",
            "dew point",
            "low ph",
            "cold-end",
            "cold end",
            "fluoride attack",
        ],
    ):
        if contains_any(haystack, ["sulfuric", "sulphuric"]):
            add(ids, "sulfuric-acid-corrosion")
        elif contains_any(haystack, ["hydrochloric", "hcl "]):
            add(ids, "hydrochloric-acid-corrosion")
        elif contains_any(haystack, ["hydrofluoric", "fluoride", "fluor"]):
            add(ids, "hf-acid-corrosion")
        elif contains_any(p, ["dew-point", "dew point", "cold-end", "cold end"]):
            add(ids, "flue-gas-dew-point-corrosion")
        elif contains_any(haystack, ["organic", "vegetable oil", "acetic", "lactic", "formic", "cumene"]):
            add(ids, "aqueous-organic-acid-corrosion")
        elif contains_any(haystack, ["boiler", "feedwater", "steam condensate", "condensate"]):
            add(ids, "boiler-water-condensate-corrosion")
        elif not has_non_api_nonmetal_context(haystack):
            add(ids, "aqueous-organic-acid-corrosion")

    if "chelant corrosion" in p:
        if contains_any(haystack, ["boiler", "feedwater", "steam"]):
            add(ids, "boiler-water-condensate-corrosion")
        else:
            add(ids, "cooling-water-corrosion")

    if contains_any(p, ["caustic", "alkalinity", "alkali-induced"]):
        if "stress" in p or "cracking" in p:
            add(ids, "caustic-cracking")
        else:
            add(ids, "caustic-corrosion")

    if re.search(r"\bamine\b", p):
        if "cracking" in p or "stress" in p:
            add(ids, "amine-cracking")
        else:
            add(ids, "amine-corrosion")

    if "ammonium bisulfide" in haystack:
        add(ids, "ammonium-bisulfide-corrosion")
    if "ammonium chloride" in haystack:
        add(ids, "ammonium-chloride-corrosion")

    if "naphthenic" in haystack:
        add(ids, "naphthenic-acid")

    if contains_any(p, ["chloride", "bromide", "halide", "chlorine"]):
        if contains_any(p, ["stress", "scc", "cracking"]) or contains_any(haystack, ["stainless", "austenitic"]):
            add(ids, "chloride-scc")
        else:
            add(ids, "cooling-water-corrosion")

    if contains_any(p, ["under-deposit", "underdeposit", "crevice corrosion", "aggressive water", "corrosive water"]):
        if contains_any(haystack, ["boiler", "feedwater", "steam condensate"]):
            add(ids, "boiler-water-condensate-corrosion")
        else:
            add(ids, "cooling-water-corrosion")

    if "atmospheric corrosion" in p or "filiform corrosion" in p:
        add(ids, "atmospheric-corrosion")

    if "galvanic corrosion" in p:
        add(ids, "galvanic-corrosion")

    if "microbiologically" in p or "mic" in p or "biogenic sulfuric" in p:
        add(ids, "mic")

    if "stray current" in p or "stray-current" in p:
        add(ids, "soil-corrosion")

    if "erosion" in p or "impingement" in p or "steam cutting" in p or "water-droplet" in p:
        if "cavitation" in p:
            add(ids, "cavitation")
        add(ids, "erosion-corrosion")

    if "cavitation" in p:
        add(ids, "cavitation")

    if "corrosion fatigue" in p:
        add(ids, "corrosion-fatigue")
    elif "thermomechanical" in p or "thermal fatigue" in p:
        add(ids, "thermal-fatigue")
    elif "fatigue" in p or "strain fatigue" in p:
        add(ids, "mechanical-fatigue")

    if "selective leaching" in p:
        if "graphitic" in p:
            add(ids, "graphitic-corrosion")
        else:
            add(ids, "dealloying")

    if "graphitic corrosion" in p:
        add(ids, "graphitic-corrosion")

    if contains_any(p, ["high-temperature corrosion (oxidation", "oxidation and nitriding"]):
        add(ids, "oxidation")
    if "nitriding" in p:
        add(ids, "nitriding")
    if "carburization" in p:
        add(ids, "carburization")
    if "decarburization" in p:
        add(ids, "decarburization")
    if "metal dusting" in p:
        add(ids, "metal-dusting")
    if "sulfidation" in p or "sulfur corrosion" in p or "sulfide corrosion" in p:
        add(ids, "sulfidation")
    if "coal-ash" in p or "salt corrosion" in p:
        add(ids, "fuel-ash-corrosion")

    if "high-temperature hydrogen attack" in p:
        add(ids, "htha")
    if "hydrogen blistering" in p or "hydrogen-induced cracking" in p or "sohic" in p:
        add(ids, "wet-h2s")
    if "hydrogen embrittlement" in p or "hydrogen-induced stress" in p or "hydrogen stress" in p:
        add(ids, "hydrogen-embrittlement")
    if "hydride embrittlement" in p or "hydriding" in p:
        add(ids, "titanium-hydriding")

    if "polythionic" in p:
        add(ids, "polythionic-acid-scc")
    if "carbonate" in p and ("stress" in p or "cracking" in p):
        add(ids, "carbonate-cracking")
    if "caustic stress" in p:
        add(ids, "caustic-cracking")
    if "season cracking" in p or ("ammonia" in p and ("stress" in p or "cracking" in p)):
        add(ids, "ammonia-scc")
    if ("stress-corrosion" in p or "stress corrosion" in p or "scc" in p) and not ids:
        if contains_any(haystack, ["stainless", "chloride", "calcium chloride"]):
            add(ids, "chloride-scc")
        elif contains_any(haystack, ["brass", "copper"]):
            add(ids, "ammonia-scc")

    if p.strip(".") == "corrosion" and not ids:
        if contains_any(haystack, ["cooling", "water"]):
            add(ids, "cooling-water-corrosion")

    if "liquid metal embrittlement" in p or "solid metal" in p or "gaseous metal" in p:
        add(ids, "liquid-metal-embrittlement")

    if "475c" in p:
        add(ids, "885f-embrittlement")
    if "sigma" in p:
        add(ids, "sigma-phase-embrittlement")
    if "creep" in p:
        add(ids, "creep")
    if "overheating" in p or "overheating" in haystack:
        add(ids, "short-term-overheating")
    if "steam blanketing" in p:
        add(ids, "steam-blanketing")
    if "embrittlement" in p and not ids:
        add(ids, "brittle-fracture")

    return ids


def extract_main_image(doc: fitz.Document, page: fitz.Page, out_path: Path) -> str | None:
    images = page.get_images(full=True)
    if not images:
        return None

    xref = max(images, key=lambda item: item[2] * item[3])[0]
    image = doc.extract_image(xref)
    ext = image.get("ext", "jpg").lower().replace("jpeg", "jpg")
    target = out_path.with_suffix(f".{ext}")
    target.write_bytes(image["image"])
    return target.as_posix()


def build_caption(fields: dict[str, str]) -> str:
    appearance = fields.get("APPEARANCE", "")
    if len(appearance) > 260:
        appearance = appearance[:257].rstrip() + "..."

    parts = [
        f"Phenomenon: {fields.get('PHENOMENON', '')}",
        f"Material: {fields.get('MATERIAL', '')}",
        f"System: {fields.get('SYSTEM', '')}",
        f"Part: {fields.get('PART', '')}",
    ]
    if appearance:
        parts.append(f"Appearance: {appearance}")
    return ". ".join(part.rstrip(".") for part in parts if not part.endswith(": "))


def main() -> int:
    if not PDF_PATH.exists():
        print(f"PDF not found: {PDF_PATH}", file=sys.stderr)
        return 1

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    doc = fitz.open(PDF_PATH)
    by_mechanism: dict[str, list[dict[str, object]]] = defaultdict(list)
    phenomenon_counts: Counter[str] = Counter()
    unmapped: Counter[str] = Counter()
    extracted = 0

    for page_number in range(PAGE_START, PAGE_END + 1):
        page = doc.load_page(page_number - 1)
        text = page.get_text()
        fields = {name: field(text, name) for name in FIELD_ORDER}
        phenomenon = fields.get("PHENOMENON", "")
        if not phenomenon:
            unmapped["<NO PHENOMENON>"] += 1
            continue

        phenomenon_counts[phenomenon] += 1
        mechanism_ids = mechanism_ids_for(phenomenon, fields)
        if not mechanism_ids:
            unmapped[phenomenon] += 1
            continue

        image_src = extract_main_image(doc, page, OUT_DIR / f"arm-atlas-p{page_number}")
        if not image_src:
            unmapped[f"{phenomenon} <NO IMAGE>"] += 1
            continue

        extracted += 1
        case_history = fields.get("CASE HISTORY", "")
        figure = {
            "figure": f"ARM-{page_number}",
            "page": page_number,
            "src": image_src,
            "source": "Corrosion Atlas",
            "relation": "PHENOMENON",
            "phenomenon": phenomenon,
            "caseHistory": case_history,
            "caption": build_caption(fields),
        }
        for mechanism_id in mechanism_ids:
            by_mechanism[mechanism_id].append(figure)

    ordered = {
        mechanism_id: sorted(figures, key=lambda item: (item["page"], item["figure"]))
        for mechanism_id, figures in sorted(by_mechanism.items())
    }
    OUT_JS.write_text(
        "window.armAtlasFigures = "
        + json.dumps(ordered, indent=2, ensure_ascii=False)
        + ";\n",
        encoding="utf-8",
    )

    print(f"pages scanned: {PAGE_END - PAGE_START + 1}")
    print(f"images extracted: {extracted}")
    print(f"mechanisms with atlas figures: {len(ordered)}")
    print(f"mapped figure references: {sum(len(v) for v in ordered.values())}")
    print("top mapped mechanisms:")
    for mechanism_id, figures in sorted(ordered.items(), key=lambda item: len(item[1]), reverse=True)[:20]:
        print(f"  {mechanism_id}: {len(figures)}")
    print("top unmapped phenomena:")
    for phenomenon, count in unmapped.most_common(20):
        print(f"  {count}: {phenomenon}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
