'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { WeddingData } from '@/lib/config';
import { tr } from '@/lib/i18n';
import { initParticles } from './particles';
import type { ParticleSystem } from './particles';
import OpeningEnvelope from './OpeningEnvelope';
import OpeningCurtain from './OpeningCurtain';
import OpeningGift from './OpeningGift';
import OpeningDoor from './OpeningDoor';
import OpeningCar from './car/OpeningCar';
import GoldenTransition from './GoldenTransition';
import './openings.css';

export default function OpeningStage({ data, onDone }: { data: WeddingData; onDone: () => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const fxRef = useRef<HTMLCanvasElement>(null);
  const spark = useRef<ParticleSystem | null>(null);
  const [phase, setPhase] = useState<'scene' | 'trans'>('scene');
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

  const toTransition = () => setPhase('trans');

  const scene = useMemo(() => {
    switch (data.opening) {
      case 'envelope':
        return <OpeningEnvelope spark={spark} onDone={toTransition} />;
      case 'car':
        return <OpeningCar onArrive={toTransition} />;
      case 'curtain':
        return <OpeningCurtain spark={spark} onDone={toTransition} />;
      case 'gift':
        return <OpeningGift spark={spark} onDone={toTransition} />;
      case 'door':
        return <OpeningDoor spark={spark} onDone={toTransition} />;
      default:
        return null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.opening]);

  return (
    <div ref={stageRef} className="stage">
      {scene}
      {phase === 'trans' && <GoldenTransition data={data} onGo={onDone} />}
      {phase === 'scene' && (
        <div className="hint-pill">{data.opening === 'car' ? t.openHintScroll : t.openHintTap}</div>
      )}
      <canvas ref={fxRef} className="fx" />
    </div>
  );
}
