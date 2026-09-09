import { NextRequest, NextResponse } from 'next/server';
import { get } from '@vercel/blob';

export const runtime = 'nodejs';

/** Private blob-dan audio axını: /api/blob-audio?path=wedding-music/xxx.mp3 */
export async function GET(req: NextRequest) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return new NextResponse('blob-konfiq-yoxdur', { status: 501 });
  }
  const path = req.nextUrl.searchParams.get('path');
  if (!path || path.includes('..') || !path.startsWith('wedding-music/')) {
    return new NextResponse('yanlış-yol', { status: 400 });
  }
  try {
    const result = await get(path, {
      access: 'private',
      token: process.env.BLOB_READ_WRITE_TOKEN
    });
    if (!result || result.statusCode !== 200 || !result.stream) {
      return new NextResponse('tapılmadı', { status: 404 });
    }
    return new NextResponse(result.stream, {
      status: 200,
      headers: {
        'Content-Type': result.blob.contentType || 'audio/mpeg',
        'Content-Length': String(result.blob.size ?? ''),
        'Cache-Control': 'private, max-age=86400',
        'Accept-Ranges': 'none'
      }
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'axın xətası';
    const status = msg.includes('not found') || msg.includes('404') ? 404 : 500;
    return new NextResponse(msg, { status });
  }
}
