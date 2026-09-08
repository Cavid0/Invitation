'use client';

import type { ParticleSystem } from './particles';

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
    setTimeout(() => scene.querySelectorAll('.light-cone').forEach((el) => el.classList.add('dim')), 2340);
    setTimeout(onDone, CURTAIN_DURATION);
  };

  return (
    <div className="scene scene-curtain" onClick={(e) => open({ x: e.clientX, y: e.clientY })}>
      <div className="curtain-glow" />
      <div className="light-cone cl" aria-hidden="true" />
      <div className="light-cone cr" aria-hidden="true" />
      {(['left', 'right'] as const).map((side) => (
        <div key={side} className={`curtain ${side}`}>
          <div className="velvet">
            <svg className="fold-svg" viewBox="0 0 200 400" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id={`fd-${side}`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#3A0A14" />
                  <stop offset="0.18" stopColor="#7E2233" />
                  <stop offset="0.34" stopColor="#4A101C" />
                  <stop offset="0.52" stopColor="#8A2A3C" />
                  <stop offset="0.7" stopColor="#52121D" />
                  <stop offset="0.86" stopColor="#6E1B2B" />
                  <stop offset="1" stopColor="#2E0810" />
                </linearGradient>
              </defs>
              <rect width="200" height="400" fill={`url(#fd-${side})`} />
            </svg>
            <div className="sheen" />
            <div className="valance" />
            <i className="dust" aria-hidden="true" />
            <i className="dust" aria-hidden="true" />
            <i className="dust" aria-hidden="true" />
            <i className="dust" aria-hidden="true" />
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
