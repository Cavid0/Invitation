import type { Metadata } from 'next';
import { cache } from 'react';
import { DESIGN_IDS } from '@/lib/config';
import type { WeddingData } from '@/lib/config';
import { kvGetInvite } from '@/lib/kv';
import InviteShell from './InviteShell';

export const dynamic = 'force-dynamic';

const getInvite = cache((slug: string) => kvGetInvite(slug));

function ogMeta(data: WeddingData | null, slug: string): Metadata {
  if (!data) {
    return { title: 'Dəvətnamə — Wedding Invitation' };
  }
  const title = `${data.groom} & ${data.bride}`;
  const parts: string[] = [];
  if (data.dateISO) parts.push(data.dateISO.split('-').reverse().join('.'));
  if (data.time) parts.push(data.time);
  if (data.venueName) parts.push(data.venueName);
  const desc = parts.join(' • ') || (data.lang === 'en' ? 'Wedding Invitation' : 'Toy dəvətnaməsi');
  // WhatsApp query-string og:image-i sevmir — sorğu-sız .png marşrutu (/og/[slug]/route.ts)
  const img = `/og/${slug}.png`;
  return {
    title,
    description: desc,
    openGraph: { title, description: desc, images: [img], type: 'website' },
    twitter: { card: 'summary_large_image', title, description: desc, images: [img] }
  };
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const data = await getInvite(params.slug);
  return ogMeta(data, params.slug);
}

export default async function InvitePage({ params }: { params: { slug: string } }) {
  const data = await getInvite(params.slug);
  return <InviteShell initial={data} />;
}
