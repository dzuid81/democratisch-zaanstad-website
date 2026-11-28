import os
from PIL import Image
from rembg import new_session, remove

INPUT_DIR = "input_fotos"
OUTPUT_DIR = "output_webp"
os.makedirs(OUTPUT_DIR, exist_ok=True)

MAPPING = {
    "JRot_675(New).jpg": "j-rot.webp",
    "KLassooy_675.jpg": "k-lassooy.webp",
    "Kerhoven-675-removebg-preview.png": "kerhoven.webp",
    "Zuidam-675-removebg-preview.png": "zuidam.webp",
    "Stella-Schoen.webp": "stella-schoen.webp",
    "MKreekel_675-removebg-preview.png": "m-kreekel.webp",
}

CANVAS_W, CANVAS_H = 600, 800
HEADROOM_RATIO = 0.20  # 20% transparante ruimte bovenin
MAX_SUBJECT_H = int(CANVAS_H * (1 - HEADROOM_RATIO))  # 640 px

SESSION = new_session("u2net_human_seg")


def has_transparent_background(img: Image.Image) -> bool:
    if img.mode != "RGBA":
        return False
    w, h = img.size
    corners = [
        img.getpixel((0, 0))[3],
        img.getpixel((w - 1, 0))[3],
        img.getpixel((0, h - 1))[3],
        img.getpixel((w - 1, h - 1))[3],
    ]
    return sum(1 for a in corners if a < 10) >= 2


for src_name, dst_name in MAPPING.items():
    src_path = os.path.join(INPUT_DIR, src_name)
    if not os.path.exists(src_path):
        print(f"Overgeslagen (niet gevonden): {src_name}")
        continue

    # 1. Openen en achtergrond transparant maken (tenzij al transparant vrijstaand)
    with Image.open(src_path) as img:
        rgba = img.convert("RGBA")
        if has_transparent_background(rgba):
            cutout = rgba
            mode_note = "bestaande transparantie behouden"
        else:
            cutout = remove(rgba, session=SESSION)
            mode_note = "achtergrond verwijderd met rembg (u2net_human_seg)"

    # 2. Strak bijsnijden rondom de persoon (transparante marges weg)
    bbox = cutout.getbbox()
    if bbox:
        cutout = cutout.crop(bbox)

    # 3. Schalen binnen 600x640 (zodat bovenin minimaal 20% ruimte blijft)
    scale = min(CANVAS_W / cutout.width, MAX_SUBJECT_H / cutout.height)
    new_w = int(cutout.width * scale)
    new_h = int(cutout.height * scale)
    resized = cutout.resize((new_w, new_h), Image.Resampling.LANCZOS)

    # 4. Plaatsen op 600x800 canvas: horizontaal gecentreerd, strak op onderrand
    canvas = Image.new("RGBA", (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
    x_offset = (CANVAS_W - new_w) // 2
    y_offset = CANVAS_H - new_h
    canvas.paste(resized, (x_offset, y_offset), resized)

    # 5. Opslaan als geoptimaliseerde WebP (< 250 KB)
    dst_path = os.path.join(OUTPUT_DIR, dst_name)
    canvas.save(dst_path, format="WEBP", quality=82, method=6)
    size_kb = os.path.getsize(dst_path) / 1024
    print(f"Klaar: {dst_name} ({CANVAS_W}x{CANVAS_H}px, {size_kb:.1f} KB) [{mode_note}]")
