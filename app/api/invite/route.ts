import { NextResponse } from 'next/server';
import type { WeddingData } from '@/lib/config';
import { rest, restEnv } from '@/lib/kv';

export const dynamic = 'force-dynamic';

const TTL_SECONDS = 31536000;

export async function POST(req: Request) {
  if (!restEnv()) return NextResponse.json({ ok: false, error: 'no-kv' }, { status: 503 });
  try {
    const body = await req.json();
    const data: WeddingData | undefined = body?.data;
    let slug: string = typeof body?.slug === 'string' ? body.slug : '';
    if (!data || !slug) return NextResponse.json({ ok: false, error: 'bad-request' }, { status: 400 });
    if (!/^[a-z0-9-]{1,48}$/.test(slug)) slug = 'devetname';
    const payload = JSON.stringify(data);
    let finalSlug = slug;
    for (let attempt = 0; attempt < 10; attempt++) {
      const suffix = attempt === 0 ? '' : `-${attempt}`;
      finalSlug = `${slug}${suffix}`;
      const existing = await rest(['GET', `inv:${finalSlug}`]);
      if (existing === null) {
        await rest(['SET', `inv:${finalSlug}`, payload, 'EX', TTL_SECONDS]);
        return NextResponse.json({ ok: true, slug: finalSlug });
      }
    }
    return NextResponse.json({ ok: false, error: 'slug-collision' }, { status: 409 });
  } catch (e) {
    const msg = e instanceof Error && e.message === 'no-kv' ? 'no-kv' : 'kv-error';
    return NextResponse.json({ ok: false, error: msg }, { status: msg === 'no-kv' ? 503 : 500 });
  }
}

export async function GET(req: Request) {
  if (!restEnv()) return NextResponse.json({ ok: false, error: 'no-kv' }, { status: 503 });
  try {
    const slug = new URL(req.url).searchParams.get('slug');
    if (!slug || !/^[a-z0-9-]{1,60}$/.test(slug)) {
      return NextResponse.json({ ok: false, error: 'bad-request' }, { status: 400 });
    }
    const raw = await rest(['GET', `inv:${slug}`]);
    if (!raw) return NextResponse.json({ ok: false, error: 'not-found' }, { status: 404 });
    return NextResponse.json({ ok: true, data: JSON.parse(raw) });
  } catch (e) {
    const msg = e instanceof Error && e.message === 'no-kv' ? 'no-kv' : 'kv-error';
    return NextResponse.json({ ok: false, error: msg }, { status: msg === 'no-kv' ? 503 : 500 });
  }
}
