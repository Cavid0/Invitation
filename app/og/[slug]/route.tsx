import { ImageResponse } from 'next/og';
import { headers } from 'next/headers';
import { kvGetInvite } from '@/lib/kv';
import { DESIGN_TOKENS } from '@/lib/designs';
import type { DesignId } from '@/lib/config';

export const dynamic = 'force-dynamic';

function isLightColor(hex: string): boolean {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
  if (!m) return true;
  const n = parseInt(m[1], 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.55;
}

async function fetchAsset(path: string): Promise<ArrayBuffer | null> {
  try {
    const h = headers();
    const host = h.get('host') || 'wedus.vercel.app';
    const proto = /^(localhost|127\.)/.test(host) ? 'http' : 'https';
    const r = await fetch(`${proto}://${host}${path}`, { cache: 'no-store' });
    if (!r.ok) return null;
    return await r.arrayBuffer();
  } catch {
    return null;
  }
}

export async function GET(_req: Request, { params }: { params: { slug: string } }) {
  let slug = params.slug || '';
  if (slug.endsWith('.png')) slug = slug.slice(0, -4);
  if (!/^[a-z0-9-]{1,60}$/.test(slug)) {
    return new Response('bad-slug', { status: 400 });
  }

  const data = await kvGetInvite(slug);
  const design: DesignId = data?.design ?? 'modern';
  const tk = DESIGN_TOKENS[design] || DESIGN_TOKENS.modern;
  const ink = tk['--ink'] || '#1C1B1A';
  const gold = tk['--gold'] || '#A98B4F';
  const inkLight = isLightColor(ink);
  const veil = inkLight ? 'rgba(10, 8, 6, 0.38)' : 'rgba(255, 255, 255, 0.32)';
  const shadow = inkLight ? '0 4px 22px rgba(0, 0, 0, 0.75)' : '0 4px 22px rgba(255, 255, 255, 0.65)';

  const names = data ? `${data.groom} & ${data.bride}` : 'Dəvətnamə';
  const eyebrow = data?.lang === 'en' ? 'WEDDING INVITATION' : 'TOY DƏVƏTNAMƏSİ';
  const date = data?.dateISO ? data.dateISO.split('-').reverse().join('.') : '';
  const dateTime = [date, data?.time].filter(Boolean).join(' • ');
  const venue = data?.venueName || '';

  const [plateBuf, script, serif] = await Promise.all([
    fetchAsset(`/bg/${design}.jpg`),
    fetchAsset('/fonts/alex-brush.ttf'),
    fetchAsset('/fonts/cormorant-500.ttf')
  ]);
  let plate = '';
  if (plateBuf) plate = `data:image/jpeg;base64,${Buffer.from(plateBuf).toString('base64')}`;

  const img = new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          backgroundImage: plate ? `url(${plate})` : undefined,
          backgroundColor: tk['--paper'],
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: plate ? veil : 'transparent', display: 'flex' }} />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1 }}>
          <div style={{ fontFamily: 'Serif', fontSize: 30, letterSpacing: 10, color: gold, textShadow: plate ? shadow : 'none' }}>
            {eyebrow}
          </div>
          <div style={{ fontFamily: 'Script', fontSize: 128, color: ink, textShadow: plate ? shadow : 'none', marginTop: 8 }}>
            {names}
          </div>
          <div style={{ height: 2, width: 180, backgroundColor: gold, marginTop: 20, marginBottom: 24, display: 'flex' }} />
          {dateTime ? (
            <div style={{ fontFamily: 'Serif', fontSize: 44, color: ink, textShadow: plate ? shadow : 'none' }}>{dateTime}</div>
          ) : null}
          {venue ? (
            <div style={{ fontFamily: 'Serif', fontSize: 40, color: ink, textShadow: plate ? shadow : 'none', marginTop: 12 }}>{venue}</div>
          ) : null}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      ...(script && serif
        ? {
            fonts: [
              { name: 'Script', data: script, style: 'normal' },
              { name: 'Serif', data: serif, style: 'normal' }
            ]
          }
        : {})
    }
  );

  return new Response(img.body, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600'
    }
  });
}
