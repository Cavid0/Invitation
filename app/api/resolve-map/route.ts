import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const COORD_TIMEOUT = 8000;

function extractFromLongUrl(url: string): { lat: number; lng: number; name: string } | null {
  const d3 = url.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
  const at = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
  const q = url.match(/[?&](?:q|query|destination|center|ll)=(-?\d+\.\d+),(-?\d+\.\d+)/);
  const m = d3 || at || q;
  if (!m) return null;
  const nameMatch = url.match(/\/place\/([^/@!]+)/);
  const name = nameMatch ? decodeURIComponent(nameMatch[1]).replace(/\+/g, ' ').trim() : '';
  return { lat: parseFloat(m[1]), lng: parseFloat(m[2]), name };
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const raw = (searchParams.get('url') || '').trim();
  if (!raw || !/^https?:\/\//i.test(raw)) {
    return NextResponse.json({ error: 'bad-url' }, { status: 400 });
  }

  let finalUrl = raw;
  try {
    const res = await fetch(raw, {
      redirect: 'follow',
      signal: AbortSignal.timeout(COORD_TIMEOUT),
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; WedusBot/1.0)' },
      cache: 'no-store'
    });
    if (res.url) finalUrl = res.url;
  } catch {
    return NextResponse.json({ error: 'resolve-failed' }, { status: 502 });
  }

  const parsed = extractFromLongUrl(finalUrl);
  if (!parsed) {
    return NextResponse.json({ error: 'no-coords' }, { status: 422 });
  }
  return NextResponse.json(parsed, { headers: { 'Cache-Control': 'no-store' } });
}
