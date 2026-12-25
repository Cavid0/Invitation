'use client';

import { useEffect, useState } from 'react';
import dynamicImport from 'next/dynamic';
import { decodeData, WeddingData } from '@/lib/config';

const Loader = () => <div className="invite-loader" />;

const OpeningStage = dynamicImport(() => import('@/components/openings/OpeningStage'), {
  ssr: false
});

const InviteView = dynamicImport(() => import('@/components/invite/InviteView'), {
  ssr: false,
  loading: Loader
});

export default function InviteShell({ initial }: { initial: WeddingData | null }) {
  const [data, setData] = useState<WeddingData | null>(initial);

  useEffect(() => {
    if (initial) return;
    const slug = window.location.pathname.split('/').pop() || '';
    const raw = window.location.hash.replace(/^#/, '');
    const fromHash = decodeData(raw);
    if (fromHash && (fromHash.groom || fromHash.bride)) {
      setData(fromHash);
      return;
    }
    let cancelled = false;
    fetch(`/api/invite?slug=${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (cancelled) return;
        const d = j?.data as WeddingData | undefined;
        if (d && (d.groom || d.bride)) setData(d);
        else window.location.replace('/');
      })
      .catch(() => {
        if (!cancelled) window.location.replace('/');
      });
    return () => {
      cancelled = true;
    };
  }, [initial]);

  if (!data) return <Loader />;
  return <InvitationExperience data={data} />;
}

function InvitationExperience({ data }: { data: WeddingData }) {
  const [stageReady, setStageReady] = useState(false);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('locked', !opened);
    return () => document.body.classList.remove('locked');
  }, [opened]);

  return (
    <>
      {stageReady ? <InviteView data={data} /> : <Loader />}
      {!opened && <OpeningStage data={data} onReady={() => setStageReady(true)} onDone={() => setOpened(true)} />}
    </>
  );
}
