import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const COORD_TIMEOUT = 8000;
const GEO_TIMEOUT = 8000;
const UA = { 'User-Agent': 'Mozilla/5.0 (compatible; WedusBot/1.0)' };

function extractExact(url: string): { lat: number; lng: number } | null {
  // 1) !3d!4d — Google-un dəqiq pin koordinatı; 2) ?q/ll/center/destination=lat,lng
  const d3 = url.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
  const q = url.match(/[?&](?:q|query|destination|center|ll)=(-?\d+\.\d+),(-?\d+\.\d+)/);
  const m = d3 || q;
  if (!m) return null;
  return { lat: parseFloat(m[1]), lng: parseFloat(m[2]) };
}

function extractViewport(url: string): { lat: number; lng: number } | null {
  // @lat,lng — görüntü mərkəzi (istifadəçi sürüşdürə bilər, ən zəif mənbə)
  const at = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
  if (!at) return null;
  return { lat: parseFloat(at[1]), lng: parseFloat(at[2]) };
}

function extractName(url: string): string {
  let name = '';
  const place = url.match(/\/(?:place|search)\/([^/@!?]+)/);
  if (place) name = place[1];
  if (!name) {
    const q = url.match(/[?&](?:q|query|destination|place)=([^&]+)/);
    if (q) name = q[1];
  }
  try {
    name = decodeURIComponent(name);
  } catch {
    /* raw qalsın */
  }
  const clean = name
    .replace(/\+/g, ' ')
    .split('/data')[0]
    .trim();
  // koordinat sətri ad deyil — ?q=lat,lng halında name boş qalsın
  if (/^-?\d+(\.\d+)?\s*,\s*-?\d+/.test(clean)) return '';
  return clean;
}

async function geocodeName(name: string): Promise<{ lat: number; lng: number; name: string } | null> {
  if (!name) return null;
  try {
    const r = await fetch(
      `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(name)}`,
      { signal: AbortSignal.timeout(GEO_TIMEOUT), headers: { ...UA, 'Accept-Language': 'az,en' }, cache: 'no-store' }
    );
    if (!r.ok) return null;
    const arr = await r.json();
    if (Array.isArray(arr) && arr.length) {
      return {
        lat: parseFloat(arr[0].lat),
        lng: parseFloat(arr[0].lon),
        name: String(arr[0].display_name || '').split(',').slice(0, 2).join(', ')
      };
    }
  } catch {
    /* şəbəkə xətası */
  }
  return null;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const raw = (searchParams.get('url') || '').trim();
  if (!raw || !/^https?:\/\//i.test(raw)) {
    return NextResponse.json({ error: 'bad-url' }, { status: 400 });
  }

  // qısa linklər (maps.app.goo.gl) üçün yönlənməni izlə
  let finalUrl = raw;
  try {
    const res = await fetch(raw, {
      redirect: 'follow',
      signal: AbortSignal.timeout(COORD_TIMEOUT),
      headers: UA,
      cache: 'no-store'
    });
    if (res.url) finalUrl = res.url;
  } catch {
    // yönlənmə alınmasa xam URL-dən çıxarmağa çalışırıq
  }

  // 1) dəqiq koordinatlar (!3d!4d və ya ?q=lat,lng)
  const exact = extractExact(finalUrl) || extractExact(raw);
  const name = extractName(finalUrl) || extractName(raw);
  if (exact) {
    return NextResponse.json({ ...exact, name }, { headers: { 'Cache-Control': 'no-store' } });
  }

  // 2) ad-geokodlama — yerin öz koordinatı (görüntü mərkəzindən dəqiqdir)
  const geo = await geocodeName(name);
  if (geo) {
    return NextResponse.json(geo, { headers: { 'Cache-Control': 'no-store' } });
  }

  // 3) son çarə — görüntü mərkəzi @lat,lng
  const vp = extractViewport(finalUrl) || extractViewport(raw);
  if (vp) {
    return NextResponse.json({ ...vp, name }, { headers: { 'Cache-Control': 'no-store' } });
  }

  return NextResponse.json({ error: 'no-coords' }, { status: 422 });
}
