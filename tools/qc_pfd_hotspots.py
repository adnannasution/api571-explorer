import re
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
APP_JS = ROOT / "app.js"


def codes_from_array(source):
    return re.findall(r'"([^"]+)"', source or "")


def page_blocks(source):
    section = source[source.index("const pfdPages = [") : source.index("const pfdView =")]
    starts = [match.start() for match in re.finditer(r"\n  \{\n    id: \"", section)]
    for index, start in enumerate(starts):
        end = starts[index + 1] if index + 1 < len(starts) else section.rindex("\n];")
        yield section[start:end]


def first_string(block, field):
    match = re.search(rf'{field}: "([^"]+)"', block)
    return match.group(1) if match else ""


def array_codes(block, field):
    match = re.search(rf"{field}: \[([\s\S]*?)\]", block)
    return codes_from_array(match.group(1)) if match else []


def hotspot_codes(block):
    match = re.search(r"hotspots: \[([\s\S]*?)\n    \]", block)
    if not match:
        return []

    hotspots = match.group(1)
    codes = re.findall(r'\{ code: "([^"]+)", x: \d+, y: \d+ \}', hotspots)

    for row in re.finditer(r"buildPfdHotspotRow\(\[([^\]]*)\]", hotspots):
        codes.extend(codes_from_array(row.group(1)))

    for grid in re.finditer(r"buildPfdHotspotGrid\(\[([\s\S]*?)\],\s*\d+,\s*\d+", hotspots):
        codes.extend(codes_from_array(grid.group(1)))

    return codes


def hotspot_size(block):
    match = re.search(r"hotspotSize: \{ width: (\d+), height: (\d+) \}", block)
    if not match:
        return None
    return int(match.group(1)), int(match.group(2))


def main():
    source = APP_JS.read_text(encoding="utf-8")
    issues = []

    for block in page_blocks(source):
        page_id = first_string(block, "id")
        figure = first_string(block, "figure")
        image = first_string(block, "image")
        keys = set(array_codes(block, "keys"))
        legend_only = set(array_codes(block, "legendOnlyKeys"))
        hotspots = set(hotspot_codes(block))

        missing = sorted(keys - legend_only - hotspots, key=lambda code: (not code.isdigit(), int(code) if code.isdigit() else code))
        extra = sorted(hotspots - keys, key=lambda code: (not code.isdigit(), int(code) if code.isdigit() else code))

        if missing:
            issues.append(f"{page_id} / {figure}: key without hotspot: {', '.join(missing)}")
        if extra:
            issues.append(f"{page_id} / {figure}: hotspot not listed in keys: {', '.join(extra)}")

        expected_size = hotspot_size(block)
        if image and expected_size:
            image_path = ROOT / image
            if not image_path.exists():
                issues.append(f"{page_id} / {figure}: missing image {image}")
            else:
                with Image.open(image_path) as img:
                    if img.size != expected_size:
                        issues.append(
                            f"{page_id} / {figure}: hotspotSize {expected_size} does not match image {img.size}"
                        )

    if issues:
        print("PFD hotspot QC failed:")
        for issue in issues:
            print(f"- {issue}")
        raise SystemExit(1)

    print("PFD hotspot QC passed.")


if __name__ == "__main__":
    main()
