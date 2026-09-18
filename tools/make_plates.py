#!/usr/bin/env python3
"""Plate generator: WhatsApp şəkillərini təmiz dəvətnamə fonlarına çevirir.
- Qara letterbox zolaqlarını kəsir (avtomatik aşkarlama)
- Kart daxilindəki bişmiş mətni median-filtr ilə əridir (maska zona limitli)
- Nəticəni public/bg/<id>.jpg kimi yazır (max en 900px)
"""
import os
from PIL import Image, ImageFilter

SRC = 'arxiv'
OUT = 'public/bg'
FILES = [
    ('pinkbow', 'pinkbow.jpg'),
    ('embroidery', 'embroidery.jpg'),
    ('swan', 'swan.jpg'),
    ('linenarch', 'linenarch.jpg'),
    ('ribbon', 'ribbon.jpg'),
    ('rosearch', 'WhatsApp Image 2026-09-09 at 23.31.59 (1).jpeg'),
    ('blushgate', 'WhatsApp Image 2026-09-09 at 23.31.59 (2).jpeg'),
    ('petal', 'WhatsApp Image 2026-09-09 at 23.31.59.jpeg'),
    ('drapery', 'WhatsApp Image 2026-09-09 at 23.32.00 (1).jpeg'),
    ('greylinen', 'WhatsApp Image 2026-09-09 at 23.32.00 (2).jpeg'),
    ('candle', 'WhatsApp Image 2026-09-09 at 23.32.00 (3).jpeg'),
    ('banquet', 'WhatsApp Image 2026-09-09 at 23.32.00 (4).jpeg'),
    ('couple', 'WhatsApp Image 2026-09-09 at 23.32.00 (5).jpeg'),
    ('nightgown', 'WhatsApp Image 2026-09-09 at 23.32.00 (6).jpeg'),
    ('pinkart', 'WhatsApp Image 2026-09-09 at 23.32.00 (7).jpeg'),
    ('darkbloom', 'WhatsApp Image 2026-09-09 at 23.32.00 (9).jpeg'),
    ('swanwaltz', 'WhatsApp Image 2026-09-09 at 23.32.01 (1).jpeg'),
    ('nightflora', 'WhatsApp Image 2026-09-09 at 23.32.01 (2).jpeg'),
    ('dusk', 'WhatsApp Image 2026-09-09 at 23.32.01.jpeg'),
    ('plaincream', 'WhatsApp Image 2026-09-09 at 21.18.34.jpeg'),
]

# mətn əritmə zonaları (kəsilmədən SONRA, nisbət 0..1): (x0, y0, x1, y1, luminance_threshold_delta)
INPAINT = {
    'pinkbow': None,
    'embroidery': None,
    'swan': (0.10, 0.30, 0.90, 0.82, 70),
    'linenarch': (0.16, 0.26, 0.84, 0.86, 70),
    'ribbon': (0.08, 0.36, 0.92, 0.80, 80),
    'rosearch': (0.06, 0.32, 0.94, 0.70, 70),
    'blushgate': (0.06, 0.32, 0.94, 0.70, 70),
    'petal': (0.06, 0.32, 0.94, 0.70, 70),
    'drapery': (0.40, 0.30, 0.96, 0.72, 75),
    'greylinen': (0.06, 0.32, 0.94, 0.70, 70),
    'candle': (0.06, 0.32, 0.94, 0.70, 70),
    'banquet': (0.06, 0.32, 0.94, 0.70, 70),
    'couple': (0.04, 0.28, 0.62, 0.74, 75),
    'nightgown': (0.10, 0.28, 0.90, 0.74, 60),
    'pinkart': (0.06, 0.32, 0.94, 0.70, 70),
    'darkbloom': (0.34, 0.30, 0.96, 0.72, 80),
    'swanwaltz': (0.06, 0.32, 0.94, 0.70, 70),
    'nightflora': (0.18, 0.28, 0.82, 0.72, 60),
    'dusk': (0.13, 0.28, 0.87, 0.72, 70),
    'plaincream': None,
}


def crop_letterbox(im: Image.Image) -> Image.Image:
    """Yuxarı/ aşağıdakı qara zolaqları kəs (orta parlamaq < 30)."""
    g = im.convert('L')
    W, H = im.size
    step = max(H // 200, 1)
    means = []
    px = g.load()
    for y in range(0, H, step):
        s = 0
        n = 0
        for x in range(0, W, max(W // 60, 1)):
            s += px[x, y]
            n += 1
        means.append((y, s / max(n, 1)))
    top = 0
    for y, m in means:
        if m > 30:
            top = y
            break
    bot = H
    for y, m in reversed(means):
        if m > 30:
            bot = y
            break
    pad = (bot - top) // 60
    top = max(0, top - pad)
    bot = min(H, bot + pad)
    if bot - top < H * 0.6:
        return im
    return im.crop((0, top, W, bot))


def inpaint_text(im: Image.Image, zone, thr_delta) -> Image.Image:
    """Zona daxilində tünd (mətn) pikselləri median filtr ilə əvəz et."""
    W, H = im.size
    x0, y0, x1, y1 = int(W * zone[0]), int(H * zone[1]), int(W * zone[2]), int(H * zone[3])
    g = im.convert('L')
    gp = g.load()
    mask = Image.new('L', im.size, 0)
    mp = mask.load()
    # yerli fon səviyyəsi: zonadaki 90%-percentil (açıq rəng)
    vals = [gp[x, y] for y in range(y0, y1, 2) for x in range(x0, x1, 2)]
    vals.sort()
    bg_level = vals[int(len(vals) * 0.9)] if vals else 255
    dark_bg = bg_level < 110
    thr = bg_level - thr_delta
    thr_hi = bg_level + thr_delta
    cnt = 0
    for y in range(y0, y1):
        for x in range(x0, x1):
            hit = gp[x, y] > thr_hi if dark_bg else gp[x, y] < thr
            if hit:
                mp[x, y] = 255
                cnt += 1
    if cnt < 40:
        return im
    # maskanı bir az genişləndir (mətn kənarları)
    mask = mask.filter(ImageFilter.MaxFilter(7))
    smoothed = im.filter(ImageFilter.MedianFilter(15))
    # yumşaq keçid üçün maskanı blur et
    soft = mask.filter(ImageFilter.GaussianBlur(2))
    out = im.copy()
    out.paste(smoothed, (0, 0), soft)
    return out


def main():
    os.makedirs(OUT, exist_ok=True)
    for name, fname in FILES:
        path = os.path.join(SRC, fname)
        im = Image.open(path).convert('RGB')
        W0, H0 = im.size
        im = crop_letterbox(im)
        W1, H1 = im.size
        zone = INPAINT.get(name)
        note = 'təmiz'
        if zone:
            im = inpaint_text(im, zone, zone[4])
            note = f'mətn əridi {zone[:4]}'
        if im.width > 900:
            im = im.resize((900, int(im.height * 900 / im.width)), Image.LANCZOS)
        out = os.path.join(OUT, f'{name}.jpg')
        im.save(out, 'JPEG', quality=88)
        print(f'{name}: {W0}x{H0} -> crop {W1}x{H1} -> {im.size[0]}x{im.size[1]} | {note} | {out}')


if __name__ == '__main__':
    main()
