'use client';

import type { ParticleSystem } from './particles';

const DOOR_DURATION = 3300;

export default function OpeningDoor({ spark, onDone }: { spark: React.MutableRefObject<ParticleSystem | null>; onDone: () => void }) {
  const open = (pt?: { x: number; y: number }) => {
    const scene = document.querySelector('.scene-door');
    if (!scene || scene.classList.contains('open')) return;
    scene.classList.add('open');
    const knob = scene.querySelector('.door-knob.l') as HTMLElement;
    const rect = knob?.getBoundingClientRect();
    const x = pt?.x ?? (rect ? rect.left + rect.width / 2 : window.innerWidth / 2);
    const y = pt?.y ?? (rect ? rect.top + rect.height / 2 : window.innerHeight / 2);
    setTimeout(() => spark.current?.burst(x, y, 24, 1.05), 1100);
    setTimeout(() => spark.current?.burst(window.innerWidth / 2, window.innerHeight / 2, 30, 1.2), 1500);
    setTimeout(onDone, DOOR_DURATION);
  };

  return (
    <div className="scene scene-door" onClick={(e) => open({ x: e.clientX, y: e.clientY })}>
      <div className="door-frame">
        <div className="door-arch" />
        <div className="door-light">
          <div className="light-rays" />
          <i className="ray-dust r1" aria-hidden="true" />
          <i className="ray-dust r2" aria-hidden="true" />
          <i className="ray-dust r3" aria-hidden="true" />
          <i className="ray-dust r4" aria-hidden="true" />
        </div>
        <div className="door-leaf l">
          <div className="door-panel p1" />
          <div className="door-panel p2" />
          <div className="door-handle l"><i aria-hidden="true" /></div>
        </div>
        <div className="door-leaf r">
          <div className="door-panel p1" />
          <div className="door-panel p2" />
          <div className="door-handle r"><i aria-hidden="true" /></div>
        </div>
        <div className="door-crown">
          <svg viewBox="0 0 120 22" aria-hidden="true">
            <path d="M60 2 L66 12 L78 8 L74 18 H46 L42 8 L54 12 Z" fill="#C9A24B" opacity="0.9" />
            <circle cx="60" cy="7" r="2.2" fill="#E8D5A3" />
          </svg>
        </div>
      </div>
    </div>
  );
}
