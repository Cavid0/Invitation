'use client';

import type { ParticleSystem } from './particles';
import { CURTAIN_PHOTO_URL } from './particles';

const CURTAIN_DURATION = 3900;

export default function OpeningCurtain({ spark, onDone }: { spark: React.MutableRefObject<ParticleSystem | null>; onDone: () => void }) {
  const open = (pt?: { x: number; y: number }) => {
    const scene = document.querySelector('.scene-curtain');
    if (!scene || scene.classList.contains('open')) return;
    const tassel = scene.querySelector('.tassel') as HTMLElement;
    const rect = tassel.getBoundingClientRect();
    const x = pt?.x ?? rect.left + rect.width / 2;
    const y = pt?.y ?? rect.top + rect.height / 2;
    spark.current?.burst(x, y, 36, 1.3);
    setTimeout(() => spark.current?.burst(x, y - 14, 22, 1), 160);
    setTimeout(() => spark.current?.burst(x, y + 10, 16, 0.8), 340);
    tassel.classList.add('rise');
    setTimeout(() => scene.classList.add('open'), 240);
    setTimeout(() => scene.querySelector('.curtain-glow')?.classList.add('fade-back'), 2340);
    setTimeout(onDone, CURTAIN_DURATION);
  };

  return (
    <div className="scene scene-curtain" onClick={(e) => open({ x: e.clientX, y: e.clientY })}>
      <div className="curtain-glow" />
      {(['left', 'right'] as const).map((side) => (
        <div key={side} className={`curtain ${side}`}>
          <div className="velvet">
            <img
              alt="" src={CURTAIN_PHOTO_URL}
              onError={(ev) => ((ev.target as HTMLImageElement).style.display = 'none')}
            />
            <div className="folds" />
            <div className="sheen" />
            <div className="valance" />
          </div>
          <div className="fringe" />
        </div>
      ))}
      <div className="tassel">
        <div className="cord c1" />
        <div className="cord c2" />
        <div className="tassel-knot" />
        <div className="tassel-skirt" />
      </div>
    </div>
  );
}
