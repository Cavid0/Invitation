#!/usr/bin/env python3
"""Klassik açılış artı botu.

Mənbələr (prioritet sırası):
1. sablonopenings/ qovluğundakı istifadəçi şəkilləri (envelope.jpg|png, curtain.*, gift.*, door.*)
2. Pinterest cəhdi (i.pinimg.com CDN linkləri — login yoxdur, uğur qaranti deyil)
3. Openverse API (CC / commercial-icazəli — etibarlı, açar tələb etmir)

İstifadə:
  python3 tools/find_opening_art.py            # hamısı: envelope curtain gift door
  python3 tools/find_opening_art.py envelope   # yalnız zərf
Çıxış: public/openings/{opening}_art.jpg (1800px hündürlük, JPEG q87)
"""
import json
import os
import time
import subprocess
import sys
import urllib.request
import urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VISION = os.path.join(ROOT, "tools", "vision_classify.swift")

# Vision təsnifatçı üçün hədəf açar sözlər
TARGET_LABELS = {
    "envelope": {"envelope", "letter", "mail", "wax", "paper", "document", "stationery"},
    "curtain": {"curtain", "drape", "theater", "theatre", "velvet"},
    "gift": {"gift", "present", "box", "bow", "ribbon", "wrapping"},
    "door": {"door", "doorway", "arch", "entrance", "wood"},
}


def content_labels(paths: list) -> dict:
    """macOS Vision ilə təsnifat: path → set(label)."""
    try:
        out = subprocess.run(
            ["swift", VISION, *paths], capture_output=True, text=True, timeout=180
        ).stdout
    except Exception:
        return {}
    res = {}
    for line in out.strip().split("\n"):
        if "::" not in line:
            continue
        name, labels = line.split("::", 1)
        res[name.strip()] = {l.split(":")[0].strip().lower() for l in labels.split(",") if l.strip()}
    return res


def matches(opening: str, labels: set) -> bool:
    targets = TARGET_LABELS[opening]
    return any(any(t in lab or lab in t for t in targets) for lab in labels)
OUT = os.path.join(ROOT, "public", "openings")
USER_DIR = os.path.join(ROOT, "sablonopenings")

QUERIES = {
    "envelope": [
        "wax seal envelope",
        "envelope with wax seal",
        "letter wax seal vintage",
    ],
    "curtain": [
        "theater curtain",
        "red velvet curtain",
        "opera curtain stage",
        "velvet drapery window",
    ],
    "gift": [
        "gift box",
        "wrapped gift box ribbon",
        "christmas present ribbon",
        "birthday gift bow",
    ],
    "door": [
        "wooden door",
        "old door",
        "doorway architecture",
    ],
}

# Köhnə tekstura → yeni art faylı (CSS-də istinadlar yenilənir)
LEGACY = {
    "envelope": "envelope_paper_texture.jpg",
    "curtain": "curtain_velvet_texture.jpg",
    "gift": "gift_satin_texture.jpg",
    "door": "luxury_wood_door.jpg",
}


def http_get(url: str, timeout: int = 25) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def try_pinterest(query: str):
    """Pinterest axtarışının pinimg CDN linklərini cəhd et (login yoxdur — çox vaxt bloklanır)."""
    try:
        html = http_get(
            "https://www.pinterest.com/resource/BaseSearchResource/get/?data="
            + urllib.parse.quote(json.dumps({"options": {"query": query, "page_size": 10}})),
            timeout=15,
        ).decode("utf-8", "ignore")
        import re
        urls = re.findall(r"https://i\.pinimg\.com/736x/[a-f0-9/]+\.jpg", html)
        return urls[:5]
    except Exception:
        return []


def openverse_candidates(query: str, n: int = 8):
    q = urllib.parse.quote(query)
    url = (
        "https://api.openverse.org/v1/images/?q=" + q
        + "&license_type=commercial&page_size=24"
    )
    data = json.loads(http_get(url))
    out = []
    for r in data.get("results", []):
        w, h = r.get("width") or 0, r.get("height") or 0
        if w < 900 or h < 900:
            continue
        out.append((r["url"], r.get("title", "")))
        if len(out) >= n:
            break
    return out


def score_image(path: str) -> float:
    """Pillow analizi: parlaqlıq orta olsun, kontrast varsa yaxşıdır, çox sıx mətn yoxdur."""
    try:
        from PIL import Image, ImageStat
        im = Image.open(path).convert("L")
        stat = ImageStat.Stat(im)
        mean = stat.mean[0]
        stddev = stat.stddev[0]
        # orta parlaqlıq ~90-170 ideal, kontrast 30+ yaxşı
        brightness_score = 1.0 - min(abs(mean - 130) / 130, 1.0)
        contrast_score = min(stddev / 60, 1.0)
        return brightness_score * 0.6 + contrast_score * 0.4
    except Exception:
        return 0.0


def process(src_bytes: bytes, dest: str):
    from PIL import Image
    import io
    im = Image.open(io.BytesIO(src_bytes)).convert("RGB")
    w, h = im.size
    # 9:16 yönümlü kəsim (ekran açılışı)
    target = 9 / 16
    if w / h > target:
        nw = int(h * target)
        x0 = (w - nw) // 2
        im = im.crop((x0, 0, x0 + nw, h))
    else:
        nh = int(w / target)
        y0 = max(0, int((h - nh) * 0.35))
        im = im.crop((0, y0, w, y0 + nh))
    im = im.resize((1013, 1800), Image.LANCZOS)
    im.save(dest, "JPEG", quality=87, optimize=True)


def user_image(opening: str):
    for f in sorted(os.listdir(USER_DIR)):
        base, ext = os.path.splitext(f.lower())
        if base == opening and ext in (".jpg", ".jpeg", ".png", ".webp"):
            return os.path.join(USER_DIR, f)
    return None


def wikimedia_candidates(query: str, n: int = 8):
    q = urllib.parse.quote(query)
    url = (
        "https://commons.wikimedia.org/w/api.php?action=query&generator=search"
        + "&gsrsearch=" + q + "&gsrnamespace=6&gsrlimit=20"
        + "&prop=imageinfo&iiprop=url|size&iiurlwidth=1600&format=json"
    )
    data = json.loads(http_get(url))
    out = []
    for p in (data.get("query", {}).get("pages", {}) or {}).values():
        ii = (p.get("imageinfo") or [{}])[0]
        w, h = ii.get("width") or 0, ii.get("height") or 0
        if w < 900 or h < 900:
            continue
        out.append((ii.get("thumburl") or ii.get("url"), p.get("title", "")))
        if len(out) >= n:
            break
    return out


def pick(opening: str) -> str:
    dest = os.path.join(OUT, f"{opening}_art.jpg")

    # 1) istifadəçi şəkli — üstün
    up = user_image(opening)
    if up:
        with open(up, "rb") as fh:
            process(fh.read(), dest)
        print(f"[{opening}] istifadəçi şəkli işlədildi: {os.path.basename(up)}")
        return dest

    # 2) Pinterest cəhdi
    best = None
    best_score = -1.0
    tmp = "/tmp/opening_art_probe"
    os.makedirs(tmp, exist_ok=True)
    sources = []
    for q in QUERIES[opening]:
        sources += [(u, f"pinterest:{q}") for u in try_pinterest(q)]
    # 3) Openverse (etibarlı)
    for qi, q in enumerate(QUERIES[opening]):
        if qi:
            time.sleep(2.5)
        try:
            sources += [(u, f"openverse:{q}") for u, _ in openverse_candidates(q)]
        except Exception as e:
            print(f"[{opening}] openverse xəta ({q}): {e}", file=sys.stderr)
        try:
            sources += [(u, f"wikimedia:{q}") for u, _ in wikimedia_candidates(q)]
        except Exception as e:
            print(f"[{opening}] wikimedia xəta ({q}): {e}", file=sys.stderr)

    probes = []
    for i, (url, src) in enumerate(sources[:30]):
        try:
            raw = http_get(url, timeout=20)
            if len(raw) < 40_000:
                continue
            probe = os.path.join(tmp, f"{opening}_{i}.bin")
            with open(probe, "wb") as fh:
                fh.write(raw)
            probes.append((probe, raw, src))
        except Exception:
            continue

    # Vision ilə məzmun yoxlaması (toplu)
    label_map = content_labels([p for p, _, _ in probes]) if probes else {}
    ok = [(p, raw, src) for p, raw, src in probes if matches(opening, label_map.get(os.path.basename(p), set()))]
    chosen_pool = ok or probes
    for p, raw, src in chosen_pool:
        s = score_image(p) + (0.5 if ok else 0.0)
        if s > best_score:
            best_score = s
            best = raw

    if not best:
        raise RuntimeError(f"[{opening}] uyğun şəkil tapılmadı")
    process(best, dest)
    print(f"[{opening}] {'məzmun-təsdiqli' if ok else 'ETİBARLI DEYİL (məzmun tapılmadı)'} — {src.split(':')[0]}, bal: {best_score:.2f}")
    return dest


def main():
    os.makedirs(OUT, exist_ok=True)
    os.makedirs(USER_DIR, exist_ok=True)
    openings = sys.argv[1:] or list(QUERIES.keys())
    for o in openings:
        if o not in QUERIES:
            print(f"naməlum açılış: {o}", file=sys.stderr)
            continue
        try:
            pick(o)
        except Exception as e:
            print(f"[{o}] ALINMADI: {e}", file=sys.stderr)
            sys.exit(1)


if __name__ == "__main__":
    main()
