#!/usr/bin/env python3
"""Şəkil-analiz botu: layout xəritəsi + palitra + mətn zonaları + çərçivə aşkarlama."""
import os
import sys
from PIL import Image, ImageFilter

DIR = sys.argv[1] if len(sys.argv) > 1 else 'sablonsekiler'
FILES = sorted(f for f in os.listdir(DIR) if f.lower().endswith(('.jpeg', '.jpg', '.png')))
CH = ' .:-=+*#%@'
NAME_MAP = ['pinkbow', 'embroidery', 'swan', 'linenarch', 'ribbon']


def hexc(rgb):
    return '#%02x%02x%02x' % rgb[:3]


def dominant(im, box, n=4):
    r = im.crop(box).convert('RGB').resize((24, 24))
    px = [(p[0] // 20 * 20, p[1] // 20 * 20, p[2] // 20 * 20) for p in r.getdata()]
    cnt = {}
    for p in px:
        cnt[p] = cnt.get(p, 0) + 1
    return [hexc(c) for c, _ in sorted(cnt.items(), key=lambda kv: -kv[1])[:n]]


def analyze(idx, path):
    im = Image.open(path).convert('RGB')
    W, H = im.size
    print(f"\n{'=' * 70}\n[{idx + 1}] {NAME_MAP[idx]}  ({W}x{H})  <- {os.path.basename(path)}\n{'=' * 70}")

    # --- ASCII parlamaq xəritəsi (kontrast gücləndirilmiş) ---
    small = im.resize((36, 58))
    g = small.convert('L')
    lo, hi = g.getextrema()
    span = max(hi - lo, 1)
    rows = []
    for y in range(58):
        row = ''.join(CH[min((g.getpixel((x, y)) - lo) * len(CH) // span, len(CH) - 1)] for x in range(36))
        rows.append(row)
    print('LAYOUT (parlaq=@ tünd=boşluq):')
    for r in rows:
        print('   ' + r)

    # --- 9 bölgə palitra ---
    print('PALİTRA (9 bölgə):')
    names = ['üst-sol', 'üst', 'üst-sağ', 'sol', 'mərkəz', 'sağ', 'alt-sol', 'alt', 'alt-sağ']
    k = 0
    for gy in range(3):
        for gx in range(3):
            box = (gx * W // 3, gy * H // 3, (gx + 1) * W // 3, (gy + 1) * H // 3)
            print(f'   {names[k]:<8} {dominant(im, box)}')
            k += 1

    # --- Mətn zonaları: yüksək kontrast qara piksel sıxlığı sətirlər üzrə ---
    gray = im.convert('L')
    W2 = 90
    H2 = int(H * W2 / W)
    gs = gray.resize((W2, H2))
    gp = gs.load()
    print('MƏTN SICLIYİ (sətir üzrə tünd-piksel %, >12% = yazı zonası):')
    text_rows = []
    for y in range(H2):
        dark = sum(1 for x in range(W2) if gp[x, y] < 90)
        pct = dark * 100 // W2
        if pct > 12:
            text_rows.append(y)
    # qruplaşdır
    bands = []
    for y in text_rows:
        if bands and y - bands[-1][1] <= 2:
            bands[-1][1] = y
        else:
            bands.append([y, y])
    for a, b in bands:
        ya, yb = a * H // H2, b * H // H2
        print(f'   yazı bandı: {ya}-{yb}px ({ya * 100 // H}%-{yb * 100 // H}%)')

    # --- Çərçivə aşkarlama: kəskin şaquli parlamaq keçidləri (kart kənarları) ---
    gsm = gray.resize((60, 80))
    gm = gsm.load()
    col_var = []
    for x in range(60):
        s = sum(abs(gm[x, y] - gm[x, y + 1]) for y in range(79))
        col_var.append(s)
    peaks = sorted(range(60), key=lambda i: -col_var[i])[:6]
    print('ŞAQULİ KƏNAR NAMİZƏDLƏR (x%):', sorted(round(p * 100 // 60) for p in peaks))
    row_var = []
    for y in range(80):
        s = sum(abs(gm[x, y] - gm[x + 1, y]) for x in range(59))
        row_var.append(s)
    rpeaks = sorted(range(80), key=lambda i: -row_var[i])[:8]
    print('ÜFÜQİ KƏNAR NAMİZƏDLƏR (y%):', sorted(round(p * 100 // 80) for p in rpeaks))

    # --- Mərkəz sütunun təmizliyi (kart içi) ---
    cx0, cx1 = W * 30 // 100, W * 70 // 100
    mid = im.crop((cx0, H * 25 // 100, cx1, H * 75 // 100)).convert('L')
    mn, mx = mid.getextrema()
    std = mid.resize((30, 30)).statstd() if hasattr(Image.Image, 'statstd') else 0
    print(f'MƏRKƏZ ZONASI: min={mn} max={mx} (kontrast {mx - mn})')


def main():
    for idx, f in enumerate(FILES):
        analyze(idx, os.path.join(DIR, f))


if __name__ == '__main__':
    main()
