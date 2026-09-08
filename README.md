# Dəvətnamə — Rəqəmsal Toy Dəvətnamə Qurucusu

Şəxsi, paylaşa bilən **rəqəmsal toy dəvətnaməsi** yaratmaq üçün veb-platforma.
Cütlük məlumatları doldurur, dizayn və açılış animasiyası seçir, platforma **təmiz, qısa link** verir:

```
https://wedus.vercel.app/p/elnur-nuray
```

Qonaq linke daxil olanda əvvəlcə seçilmiş **açılış animasiyası** oynayır
(zərf açılır, məxmər pərdə ayrılır, hədiyyə qutusu açılır və ya qapı qağayı açılır),
sonra qızılı keçidlə **dəvətnamə** görünür: adlar, geri sayım, məkan xəritəsi, musiqi.

---

## Xüsusiyyətlər

### Dizaynlar — 16 ədəd
| Üslub | Rəng tonu | Fon |
|---|---|---|
| Muasir | tünd krem | mərmər editor |
| Parlaq İşıq (Glow) | isti krem | yumşaq parıltı |
| Qızılı | tünd qəhvəyi + qızıl | qızılı bokeh |
| Bordo | tünd bordo + qızıl | bordo toxuma |
| Yasəmən | açıq bənövşəyi | yasəmən yaxın plan |
| Mavi Qızıl Gül | tünd navy + qızıl | mavi gül |
| Qızıl Üzüklər | açıq + qızıl | üzüklər |
| Fon Foto | açıq neytral | toy fotosu |
| Zümrüd | tünd yaşıl + qızıl | zümrüd toxuma |
| Art Deco | tünd qızıl | qızılı işıqlı tavan |
| Teatr | bordo-qara + qızıl | qırmızı məxmər pərdə |
| Kral Sarayı | tünd + qızıl + qırmızı | tünd fonda güllər |
| Gizli Bağ | açıq yaşıl | gül tağlı bağ yolu |
| Dəniz Kənarı | ağ + mavi | golden hour dəniz |
| Şampan | bej-krem + qızıl | şampan stəkanları |
| Boho | krem + terrakota | quru çiçəklər |

Hər dizaynın öz **rəng tokenləri** (`--paper`, `--ink`, `--gold`…), **emblem-i** və
**üst bəzəy-i** var (deko ürək çərçivəsi, tac + dəfnə, ipək fiyonk, rozetkalar…).

### Açılış animasiyaları — 4 ədəd
- **Zərf** — feTurbulence ilə real mum möhür (İ&A monoqramlı), çatlayanda yarımlar fiziki düşür, kağızda işıq süpürməsi
- **Pərdə** — BÜTÜN məxmər pərdə ortadan ayrılır, sabit valans, volumetrik işıq konusları, süzülən toz
- **Hədiyyə** — satin qutu, lent parıltısı, işıq konusu, qızıl toz
- **Qapı** — iri taxta qapı, ikili arxitrav, specular dəstəklər, işıq şüaları + toz

Seçici kartlarda qara animasiya pəncərələri yoxdur — yalnız zərif qızıl SVG ikon + ad.

### Canlı önizləmə
- **Desktop (≥1024px):** solda yapışqan telefon önizləməsi, sağda forma — yazdıqca **dərhal** dəyişir
- **Mobil:** sağ küncdə üzən göz düyməsi → canlı nümunə modali

### Qısa link + saxlama
- Məlumat **Upstash Redis**-də (Vercel KV) `inv:{slug}` açarı ilə, **1 il** TTL
- Create → `POST /api/invite` → **təmiz link** `/p/ad` (URL-də heç bir data yoxdur)
- KV cavab verməsə → **hash fallback**: məlumat sıxılmış `#c=…` formatında linkdə (pipe formatı + base64url, ~99 simvol)
- Köhnə paylaşılan linklər həmişə işləyir (JSON və pipe formatı dekodlanır)

### Xəritə + ünvan
- Axtarış sahəsinə **Google Maps linki yapışdıranda** (`@lat,lng`, `!3d!4d`, `?q=`) avtomatik pin + ünvan adı doldurulur
- Yazmaq bitəndə 600ms sonra avtomatik axtarış (Nominatim), xəritədə pin sürüklənə bilir
- Dəvətnamədə **pinned Google Maps embed** + "Google Maps-də Bax" düyməsi

### Digər
- Geri sayım, fon musiqisi (on/off), AZ/EN dil, favicon, açılış → dəvətnamə **dizayn-tonlu yumşaq keçid**

---

## Texnologiyalar

| Alət | Məqsəd |
|---|---|
| Next.js 14 (App Router) + TypeScript | framework, API route-lar |
| Xalis CSS (Tailwind yox) | bütün üslublar — dizayn tam nəzarət altında |
| Upstash Redis (Vercel KV) | dəvətnamə saxlama (REST fetch, SDK yoxdur) |
| Leaflet + Google tile server | formadakı xəritə seçici |
| Nominatim (OpenStreetMap) | ünvan axtarış / reverse geocode |
| Google Maps embed | dəvətnamədəki xəritə (API açarı lazım deyil) |
| Unsplash | dizayn fonları + açılış teksturaları |

---

## Qovluq Strukturu

```
app/
  page.tsx                 → kataloq: 16 dizayn telefon çərçivələrində
  create/page.tsx          → yaradıcı: forma + canlı önizləmə + link
  p/[slug]/page.tsx        → qonaq səhifəsi: açılış → dəvətnamə (KV → hash fallback)
  api/invite/route.ts      → POST (saxla) / GET (oxu) — Upstash REST
  icon.svg                 → favicon (qızıl üzüklər + ürək)
  globals.css              → ümumi üslublar (forma, kataloq, nəticə kartı…)

components/
  openings/                → 4 açılış animasiyası + səhnə CSS + hissəciklər
  invite/                  → InviteView (dəvətnamə), Countdown, MapEmbed, MusicToggle, Hearts
  designs/                 → DesignEmblem (hər dizayna öz emblem), BackdropArt
  preview/                 → DesignPreview, LivePreviewModal + preview CSS-ləri
  shared/                  → PhoneFrame + phone.css

lib/
  config.ts                → tiplər, DESIGN_IDS/OPENING_IDS, sıx kodlaşdırma (encode/decode)
  designs.tsx              → rəng tokenləri, fonlar (local+remote), şriftlər, wash
  i18n.ts                  → AZ/EN bütün mətnlər

public/
  bg/                      → 16 dizayn fon şəkli
  openings/                → açılış teksturaları (kağız, məxmər, satin, taxta)
```

---

## Quraşdırma

```bash
git clone https://github.com/Cavid0/Invitation.git
cd Invitation
npm install
npm run dev
```

Sayt `http://localhost:3000` işə düşür.

**KV olmadan da işləyir** — linklər hash formatında verilir.
Real qısa linklər üçün `.env.local` əlavə edin:

```
KV_REST_API_URL=https://...upstash.io
KV_REST_API_TOKEN=AXX...
```

(bu dəyərləri Vercel → Storage → Upstash → Quickstart bölməsindən götürün)

## Deploy (Vercel)

1. Repoyu Vercel-ə import edin
2. **Storage → Create Database → Upstash → Upstash for Redis**
   - Ad: `wedus-kv` · Region: `Frankfurt (eu-central-1)` · Plan: Free
3. **Connect to Project** → Production + Preview
4. Deploy — env dəyişənləri avtomatik əlavə olunur

---

## İşləmə Prinsipi (link formatları)

**Yeni (KV):** link yalnız adı daşıyır → `/p/elnur-nuray`
- Qonaq səhifəsi `GET /api/invite?slug=elnur-nuray` çağırır → dəvətnamə məlumatı

**Fallback (hash):** məlumat linkin içində → `/p/slug#c=RWxudXJ8…`
- Format: `ad|ad2|tarix|saat|məkan|lat|lng|ünvan|musiqi|açılış|dizayn|dil` → base64url
- Sahələr sıradır: adlar/tarix/məkan mütləq, qalanlar default-dursa boş buraxılır
- Dekoder JSON və pipe formatlarının hər ikisini dəstəkləyir (geri uyğunluq)
