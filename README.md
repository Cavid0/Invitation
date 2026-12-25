# Dəvətnamə

Rəqəmsal toy dəvətnaməsi hazırlamaq üçün sayt. Cütlük dizaynı seçir, məlumatları yazır və qonaqlara göndərmək üçün qısa link alır:

```
https://wedus.vercel.app/p/elnur-nuray
```

Qonaq linkə girəndə əvvəlcə seçilmiş açılış (zərf, pərdə, hədiyyə və ya qapı), sonra dəvətnamə görünür: adlar, geri sayım, məkan, xəritə və musiqi.

## İmkanlar

- 34 dizayn. Üçündə (Memories, Album, Cinema) cütlük öz şəkillərini yükləyə bilir.
- 4 açılış animasiyası. Animasiya gedərkən ikinci toxunuş onu ötürür.
- Telefon çərçivəsində canlı önizləmə.
- Ünvan axtarışı, xəritədə pin və Google Maps linkini tanıma.
- Fon musiqisi və başlanğıc saniyəsinin seçimi.
- Azərbaycan və ingilis dilləri.

## Texnologiyalar

Next.js 14 (App Router), React 18, TypeScript, CSS, Leaflet, Upstash Redis (Vercel KV). Xəritə plitələri Esri, ünvan axtarışı Nominatim üzərindən işləyir.

## Qovluqlar

```
app/
  page.tsx                kataloq
  create/page.tsx         dəvətnamə qurucusu
  p/[slug]/               qonaq səhifəsi
  og/[slug]/route.tsx     paylaşım şəkli
  api/                    saxlama, xəritə linki, köhnə səs faylları
components/
  invite/                 dəvətnamə görünüşü
  openings/               açılış səhnələri və animasiya
  preview/                önizləmə
  designs/                fon və emblemlər
  shared/                 telefon çərçivəsi, alt hissə
lib/
  config.ts               tiplər, dizayn siyahısı, link formatı
  designs.ts              adlar, rənglər, fonlar, filtrlər
  heroArt.ts              tam ekran dizaynların çizimləri
  i18n.ts                 mətnlər
```

## Quraşdırma

```bash
git clone https://github.com/Cavid0/Invitation.git
cd Invitation
npm install
npm run dev
```

Sayt `http://localhost:3000` işə düşür.

**KV olmadan da işləyir**: linklər hash formatında verilir.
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
4. Deploy: env dəyişənləri avtomatik əlavə olunur

## Link formatları

- `/p/elnur-nuray`: məlumat KV-də `inv:{slug}` açarı ilə 1 il saxlanır.
- `/p/slug#c=...`: KV cavab verməyəndə məlumat linkin özündə daşınır.

Köhnə linklər işləməyə davam edir, ona görə `lib/config.ts` içindəki dizayn kodlarını dəyişməyin.
