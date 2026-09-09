import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

const AUDIO_EXT = /\.(mp3|m4a|aac|ogg|oga|wav|weba|opus)$/i;

/** MP3/audio link yoxlaması: HEAD → lazım olsa GET Range */
export async function GET(req: NextRequest) {
  const raw = req.nextUrl.searchParams.get('url')?.trim();
  if (!raw) return NextResponse.json({ ok: false, reason: 'url-yoxdur' }, { status: 400 });

  let url: URL;
  try {
    url = new URL(/^https?:\/\//.test(raw) ? raw : `https://${raw}`);
  } catch {
    return NextResponse.json({ ok: false, reason: 'url-yanlış' }, { status: 400 });
  }
  if (!/^https?:$/.test(url.protocol)) {
    return NextResponse.json({ ok: false, reason: 'protokol' }, { status: 400 });
  }

  const isAudioExt = AUDIO_EXT.test(url.pathname);
  try {
    let res = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(8000) });
    if (!res.ok && res.status === 405) {
      res = await fetch(url, { headers: { Range: 'bytes=0-1' }, redirect: 'follow', signal: AbortSignal.timeout(8000) });
    }
    if (!res.ok) {
      return NextResponse.json({ ok: false, reason: `HTTP ${res.status}` });
    }
    const ct = res.headers.get('content-type') ?? '';
    const size = Number(res.headers.get('content-length') ?? 0);
    const audio = ct.startsWith('audio/') || ct === 'application/ogg' || ct === 'binary/octet-stream' || (isAudioExt && (ct.startsWith('text/') ? false : true)) || (isAudioExt && !ct.startsWith('text/') && ct !== 'application/json');
    if (!audio && !isAudioExt) {
      return NextResponse.json({ ok: false, reason: `audio deyil (${ct || 'bilinmir'})` });
    }
    if (size && size > 20 * 1024 * 1024) {
      return NextResponse.json({ ok: false, reason: 'çox böyük (>20MB)' });
    }
    return NextResponse.json({ ok: true, contentType: ct, size });
  } catch (e) {
    return NextResponse.json({ ok: false, reason: e instanceof Error ? e.message : 'şəbəkə xətası' });
  }
}
