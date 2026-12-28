"""Optimize image file sizes without changing image names, dimensions or quality visibly.

- Compresses JPEG assets in src/assets in place (progressive, optimized, quality 85).
- Converts the public certificate previews to WebP (quality 86) and removes the old JPEGs.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent


def optimize_jpegs():
    before_total = 0
    after_total = 0
    count = 0
    for path in sorted((ROOT / "src" / "assets").rglob("*")):
        if path.suffix.lower() not in {".jpg", ".jpeg"}:
            continue
        before = path.stat().st_size
        before_total += before
        if before <= 50_000:
            after_total += before
            continue
        with Image.open(path) as image:
            rgb = image.convert("RGB")
            temp = path.with_suffix(path.suffix + ".tmp")
            rgb.save(temp, "JPEG", quality=85, optimize=True, progressive=True)
        after = temp.stat().st_size
        if after < before:
            temp.replace(path)
            after_total += after
            count += 1
        else:
            temp.unlink()
            after_total += before
    print(f"JPEG assets: compressed {count} files, {before_total / 1024:.0f} KB -> {after_total / 1024:.0f} KB")


def convert_certificates():
    cert_dir = ROOT / "public" / "certificates"
    for name in ["udyam-registration.jpg", "iso-9001-2015.jpg"]:
        source = cert_dir / name
        target = cert_dir / name.replace(".jpg", ".webp")
        with Image.open(source) as image:
            image.save(target, "WEBP", quality=86, method=6)
        print(f"Certificate {name}: {source.stat().st_size / 1024:.0f} KB -> {target.stat().st_size / 1024:.0f} KB")
        source.unlink()


if __name__ == "__main__":
    optimize_jpegs()
    convert_certificates()
