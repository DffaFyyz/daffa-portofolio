"""Run with python3 checks/optimize-images.py (requires Pillow with WebP support)."""
from pathlib import Path

from PIL import Image, ImageOps

assets = Path(__file__).resolve().parents[1] / "src" / "assets"
sources = sorted((assets / "projects").rglob("*.png")) + [
    assets / "experiences" / "codeavour-certif.png",
    assets / "profile.png",
]
before = after = 0
for source in sources:
    target = source.with_suffix(".webp")
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original).convert("RGBA" if "A" in original.getbands() else "RGB")
        is_profile = source.name == "profile.png"
        if is_profile:
            image.thumbnail((960, 1200), Image.Resampling.LANCZOS)
        image.save(target, "WEBP", lossless=not is_profile, quality=85 if is_profile else 100, method=6, exact=True)
        with Image.open(target) as result:
            result.load()
            assert result.size == image.size, f"Dimensions changed: {source}"
            if not is_profile:
                assert result.convert("RGBA").tobytes() == image.convert("RGBA").tobytes(), f"Pixel mismatch: {source}"
    old, new = source.stat().st_size, target.stat().st_size
    assert new < old, f"No saving: {source}"
    before += old
    after += new
    print(f"{source.name}: {old:,} -> {new:,} bytes")
print(f"Total: {before:,} -> {after:,} bytes ({(1 - after / before):.1%} smaller)")
with Image.open(assets / "experiences" / "codeavour-certif.png") as original:
    thumbnail = ImageOps.exif_transpose(original).convert("RGBA")
    thumbnail.thumbnail((720, 720), Image.Resampling.LANCZOS)
    target = assets / "experiences" / "codeavour-certif-thumbnail.webp"
    thumbnail.save(target, "WEBP", quality=85, method=6)
    with Image.open(target) as result:
        result.load()
        assert result.size == thumbnail.size
    print(f"Certificate thumbnail: {target.stat().st_size:,} bytes")
