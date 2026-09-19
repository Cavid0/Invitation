import type { Metadata } from 'next';
import { cache } from 'react';
import { DESIGN_IDS } from '@/lib/config';
import type { WeddingData } from '@/lib/config';
import { kvGetInvite } from '@/lib/kv';
import InviteShell from './InviteShell';

export const dynamic = 'force-dynamic';

const getInvite = cache((slug: string) => kvGetInvite(slug));

function ogMeta(data: WeddingData | null): Metadata {
  if (!data) {
    return { title: 'Dəvətnamə — Wedding Invitation' };
  }
  const title = `${data.groom} & ${data.bride}`;
  const parts: string[] = [];
  if (data.dateISO) parts.push(data.dateISO.split('-').reverse().join('.'));
  if (data.time) parts.push(data.time);
  if (data.venueName) parts.push(data.venueName);
  const desc = parts.join(' • ') || (data.lang === 'en' ? 'Wedding Invitation' : 'Toy dəvətnaməsi');
  // şəkli opengraph-image.tsx fayl-konvensiyası generasiya edir — burada yalnız mətn
  return {
    title,
    description: desc,
    openGraph: { title, description: desc, type: 'website' },
    twitter: { card: 'summary_large_image', title, description: desc }
  };
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const data = await getInvite(params.slug);
  return ogMeta(data);
}

export default async function InvitePage({ params }: { params: { slug: string } }) {
  const data = await getInvite(params.slug);
  return <InviteShell initial={data} />;
}
