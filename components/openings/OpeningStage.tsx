'use client';

import { useEffect, useRef } from 'react';
import type { WeddingData } from '@/lib/config';
import { openingTone } from '@/lib/designs';
import { tr } from '@/lib/i18n';
import OpeningScene from './OpeningScene';
import { playOpening } from './timeline';
import './openings.css';

export default function OpeningStage({ data, onReady, onDone }: { data: WeddingData; onReady?: () => void; onDone: () => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const running = useRef<Animation[]>([]);
  const t = tr(data.lang);

  useEffect(() => {
    onReady?.();
    return () => running.current.forEach((a) => a.cancel());
  }, []);

  const open = () => {
    if (!stageRef.current) return;
    if (running.current.length) {
      running.current.forEach((a) => a.finish());
      return;
    }
    running.current = playOpening(stageRef.current, data.opening);
    Promise.all(running.current.map((a) => a.finished)).then(onDone).catch(() => {});
  };

  return (
    <div
      ref={stageRef}
      className="stage"
      data-tone={openingTone(data.design)}
      role="button"
      tabIndex={0}
      aria-label={t.openHintTap}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      }}
    >
      <OpeningScene
        opening={data.opening}
        tone={openingTone(data.design)}
        groom={data.groom}
        bride={data.bride}
        subtitle={t.transSubtitle}
      />
      <div className={`hint hint-${data.opening}`}>{t.openHintTap}</div>
    </div>
  );
}
