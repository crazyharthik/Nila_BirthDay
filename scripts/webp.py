"""Make web-sized WebP copies of an illustration.

    python3 scripts/webp.py public/images/nila-char.png 720 1080 1440
    python3 scripts/webp.py public/images/nila-landing-bg.png 720 1080 1512 --blur

writes <name>-<width>.webp next to the source (transparency is kept).
--blur also writes <name>-blur.webp: a tiny, softly blurred copy used as
a placeholder while the picture loads and to fill the sides on wide screens.
Run it again whenever you replace the source. Needs Pillow (pip install pillow).
"""
import sys
from pathlib import Path

from PIL import Image, ImageFilter

args = [a for a in sys.argv[1:] if not a.startswith('--')]
src = Path(args[0])
widths = [int(w) for w in args[1:]] or [640, 960, 1280]
image = Image.open(src)
opaque = 'A' not in image.getbands() or image.getchannel('A').getextrema()[0] == 255
image = image.convert('RGB' if opaque else 'RGBA')


def save(img, out, quality):
    img.save(out, 'WEBP', quality=quality, method=6)
    print(f'{out}  {img.width}x{img.height}  {out.stat().st_size // 1024} KB')


for width in widths:
    height = round(image.height * width / image.width)
    save(image.resize((width, height), Image.LANCZOS), src.with_name(f'{src.stem}-{width}.webp'), 82)

if '--blur' in sys.argv:
    small = image.resize((64, round(image.height * 64 / image.width)), Image.LANCZOS)
    small = small.filter(ImageFilter.GaussianBlur(3)).resize((128, round(image.height * 128 / image.width)), Image.LANCZOS)
    save(small.filter(ImageFilter.GaussianBlur(4)), src.with_name(f'{src.stem}-blur.webp'), 70)
