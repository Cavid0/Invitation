'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { WeddingData } from '@/lib/config';
import { tr } from '@/lib/i18n';
import { designWash } from '@/lib/designs';
import { initParticles } from './particles';
import type { ParticleSystem } from './particles';
import OpeningEnvelope from './OpeningEnvelope';
import OpeningCurtain from './OpeningCurtain';
import OpeningGift from './OpeningGift';
import OpeningDoor from './OpeningDoor';
import './openings.css';

export default function OpeningStage({ data, onDone }: { data: WeddingData; onDone: () => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const fxRef = useRef<HTMLCanvasElement>(null);
  const spark = useRef<ParticleSystem | null>(null);
  const [leaving, setLeaving] = useState(false);
  const t = useMemo(() => tr(data.lang), [data.lang]);

  useEffect(() => {
    const canvas = fxRef.current;
    if (!canvas) return;
    const engine = initParticles(canvas);
    spark.current = engine.spark;
    return () => engine.destroyAll();
  }, []);

  useEffect(() => {
    document.body.classList.add('locked');
    return () => document.body.classList.remove('locked');
  }, []);

  const finish = () => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(onDone, 600);
  };

  const monogram = `${(data.groom.trim()[0] || 'B').toUpperCase()}&${(data.bride.trim()[0] || 'G').toUpperCase()}`;

  const scene = useMemo(() => {
    switch (data.opening) {
      case 'envelope':
        return <OpeningEnvelope monogram={monogram} spark={spark} onDone={finish} />;
      case 'curtain':
        return <OpeningCurtain spark={spark} onDone={finish} />;
      case 'gift':
        return <OpeningGift spark={spark} onDone={finish} />;
      case 'door':
        return <OpeningDoor spark={spark} onDone={finish} />;
      default:
        return null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.opening, monogram]);

  return (
    <div
      ref={stageRef}
      className={`stage ${leaving ? 'leaving' : ''}`}
      style={{ '--stage-wash': designWash(data.design) } as React.CSSProperties}
    >
      {scene}
      {!leaving && <div className="hint-pill">{t.openHintTap}</div>}
      <canvas ref={fxRef} className="fx" />
    </div>
  );
}
