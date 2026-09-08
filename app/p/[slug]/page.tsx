'use client';

import { useEffect, useState } from 'react';
import dynamicImport from 'next/dynamic';
import { decodeData, WeddingData } from '@/lib/config';

const Loader = () => <div style={{ minHeight: '100dvh', background: '#0D0A0B' }} />;

const OpeningStage = dynamicImport(() => import('@/components/openings/OpeningStage'), {
  ssr: false,
  loading: Loader
});

const InviteView = dynamicImport(() => import('@/components/invite/InviteView'), {
  ssr: false,
  loading: Loader
});

export default function InvitePage() {
  const [data, setData] = useState<WeddingData | null>(null);

  useEffect(() => {
    const raw = window.location.hash.replace(/^#/, '');
    const parsed = decodeData(raw);
    if (!parsed || (!parsed.groom && !parsed.bride)) {
      window.location.replace('/');
      return;
    }
    setData(parsed);
  }, []);

  if (!data) return <Loader />;
  return <InvitationExperience data={data} />;
}

function InvitationExperience({ data }: { data: WeddingData }) {
  const [stageDone, setStageDone] = useState(false);

  return stageDone ? (
    <InviteView data={data} enter />
  ) : (
    <OpeningStage data={data} onDone={() => setStageDone(true)} />
  );
}
