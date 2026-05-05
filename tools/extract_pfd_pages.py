from pathlib import Path

import fitz
from PIL import Image


PDF_PATH = Path(r"c:\Users\agustinus.pp\Desktop\API RP 571.pdf")
OUTPUT_DIR = Path("assets/pfd")
START_PAGE = 348
END_PAGE = 363
ZOOM = 1.65
SOURCE_SIZE = (1010, 1307)
DISPLAY_CROP = (80, 110, 930, 1190)


def scaled_crop(width: int, height: int) -> tuple[int, int, int, int]:
    width_scale = width / SOURCE_SIZE[0]
    height_scale = height / SOURCE_SIZE[1]
    left, top, right, bottom = DISPLAY_CROP
    return (
        round(left * width_scale),
        round(top * height_scale),
        round(right * width_scale),
        round(bottom * height_scale),
    )


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    doc = fitz.open(PDF_PATH)
    matrix = fitz.Matrix(ZOOM, ZOOM)

    for page_no in range(START_PAGE, END_PAGE + 1):
        page = doc[page_no - 1]
        pix = page.get_pixmap(matrix=matrix, alpha=False)
        image = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        image = image.crop(scaled_crop(pix.width, pix.height)).rotate(-90, expand=True)
        output_path = OUTPUT_DIR / f"api571-pfd-p{page_no}.jpg"
        image.save(output_path, quality=88)
        print(output_path.as_posix())


if __name__ == "__main__":
    main()
