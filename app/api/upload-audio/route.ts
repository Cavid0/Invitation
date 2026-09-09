import { NextRequest, NextResponse } from 'next/server';
import { put } from '@vercel/blob';

export const runtime = 'nodejs';

const MAX_BYTES = 4_500_000; // Vercel serverless body limiti 4.5MB

export async function GET() {
  return NextResponse.json({ configured: Boolean(process.env.BLOB_READ_WRITE_TOKEN) });
}

/** İstifadəçinin öz MP3 faylı → Vercel Blob */
export async function POST(req: NextRequest) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ ok: false, reason: 'blob-konfiq-yoxdur' }, { status: 501 });
  }
  try {
    const form = await req.formData();
    const file = form.get('file');
    if (!(file instanceof File)) {
      return NextResponse.json({ ok: false, reason: 'fayl-yoxdur' }, { status: 400 });
    }
    if (!file.type.startsWith('audio/')) {
      return NextResponse.json({ ok: false, reason: 'audio deyil' }, { status: 415 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ ok: false, reason: 'boyuk' }, { status: 413 });
    }
    const safe = file.name.replace(/[^\w.-]+/g, '-').slice(-60) || 'audio.mp3';
    const blob = await put(`wedding-music/${Date.now()}-${safe}`, file, {
      access: 'private',
      addRandomSuffix: true,
      token: process.env.BLOB_READ_WRITE_TOKEN
    });
    return NextResponse.json({ ok: true, url: blob.url, pathname: blob.pathname, size: file.size });
  } catch (e) {
    return NextResponse.json(
      { ok: false, reason: e instanceof Error ? e.message : 'yukleme-xetasi' },
      { status: 500 }
    );
  }
}
