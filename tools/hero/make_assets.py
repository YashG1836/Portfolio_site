"""Build the hero and logo images from two cut-out photos.

    python3 tools/hero/make_assets.py <portrait-cut.png> <logo-cut.png>

Both inputs are RGBA cut-outs (see cutout.swift). Writes:
    assets/img/hero/portrait.webp   B&W cut-out, the photo half of the hero
    assets/img/hero/sketch.webp     pen-and-ink drawing of the same cut-out (dark lines on white)
    assets/img/mark.webp            small B&W cut-out for the logo (138px tall, shown at 46px)
Needs Pillow, numpy and ImageMagick (`magick`) for the WebP encoding.
"""
import subprocess, sys, tempfile, os
import numpy as np
from PIL import Image, ImageFilter, ImageOps, ImageEnhance

OUT = "assets/img"
f32 = lambda im: np.array(im).astype(np.float32)
u8 = lambda a: Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


def trim(img, pad=6):
    a = np.array(img.split()[-1]); ys, xs = np.where(a > 8)
    return img.crop((max(xs.min() - pad, 0), max(ys.min() - pad, 0), min(xs.max() + pad, img.width), min(ys.max() + 1, img.height)))


def bw(img, contrast=1.18, bright=1.02):
    g = ImageOps.autocontrast(ImageOps.grayscale(img.convert("RGB")), cutoff=0.6)
    g = ImageEnhance.Brightness(ImageEnhance.Contrast(g).enhance(contrast)).enhance(bright)
    return Image.merge("LA", (g, img.split()[-1]))


def sketch(cut):
    """Colour-dodge contours plus tone-driven hatching, drawn at 2x. Returns line strength 0..1."""
    img = cut.resize((cut.width * 2, cut.height * 2), Image.LANCZOS)
    alpha = f32(img.split()[-1].filter(ImageFilter.MinFilter(3))) / 255
    g0 = ImageOps.autocontrast(ImageOps.grayscale(img.convert("RGB")), cutoff=0.5)
    g = f32(g0.filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(1.0)))    # kills JPEG blocks
    gt = f32(g0.filter(ImageFilter.MedianFilter(9)).filter(ImageFilter.GaussianBlur(4)))      # smooth tone for hatching
    blur = f32(u8(255 - g).filter(ImageFilter.GaussianBlur(14)))
    dodge = np.clip(g * 255.0 / np.maximum(255.0 - blur, 1), 0, 255)
    lines = np.clip((255 - dodge) / 255 * 2.1 - 0.06, 0, 1) ** 0.9
    h, w = g.shape
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    rng = np.random.default_rng(11)
    wob = f32(u8(rng.random((h // 40 + 1, w // 40 + 1)) * 255).resize((w, h), Image.BICUBIC)) / 255
    tone = np.clip((150 - gt) / 150, 0, 1)
    sp = 14.0

    def strokes(c, s, width):
        p = np.abs(((xx * c + yy * s + 9000 + wob * 9) % sp) - sp / 2)
        return np.clip(1.0 - p / np.maximum(width, 0.01), 0, 1)

    s1 = strokes(0.82, 0.57, 0.7 + 2.0 * tone) * np.clip(tone * 1.6 - 0.12, 0, 1)                         # ~35deg
    s2 = strokes(0.57, -0.82, 0.6 + 2.2 * np.clip(tone - 0.45, 0, 1) * 2) * np.clip((tone - 0.45) * 2.4, 0, 1)  # cross, shadows only
    a = np.clip(np.maximum(lines, np.clip(s1 + s2, 0, 1) * 0.62), 0, 1)
    edge = f32(u8(alpha * 255).filter(ImageFilter.FIND_EDGES).filter(ImageFilter.GaussianBlur(1.0))) / 255
    a = np.clip(np.maximum(a, edge * 0.85), 0, 1) * alpha
    a *= np.clip((h - yy) / (h * 0.12), 0, 1)              # fade out the cropped bottom edge
    a = np.round(a * 24) / 24                               # fewer levels compress better, look the same
    a[a < 0.05] = 0
    return a


def webp(img, path, *args):
    with tempfile.TemporaryDirectory() as tmp:
        src = os.path.join(tmp, "in.png"); img.save(src)
        subprocess.run(["magick", src, *args, "-strip", "-define", "webp:method=6", path], check=True)
    print("wrote", path, os.path.getsize(path), "bytes")


def main(portrait_cut, logo_cut):
    os.makedirs(f"{OUT}/hero", exist_ok=True)
    cut = trim(Image.open(portrait_cut).convert("RGBA"))
    webp(bw(cut), f"{OUT}/hero/portrait.webp", "-quality", "84", "-define", "webp:alpha-quality=95")
    paper = Image.fromarray(255 - (sketch(cut) * 255).astype(np.uint8))      # dark lines on white
    webp(paper, f"{OUT}/hero/sketch.webp", "-resize", "80%", "-colorspace", "Gray", "-quality", "70")
    logo = bw(trim(Image.open(logo_cut).convert("RGBA")), contrast=1.25)    # the whole cut-out, head to waist
    webp(logo, f"{OUT}/mark.webp", "-resize", "x138", "-quality", "85", "-define", "webp:alpha-quality=95")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
