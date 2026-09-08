'use client';

import type { ParticleSystem } from './particles';

const DOOR_DURATION = 3200;

export default function OpeningDoor({ spark, onDone }: { spark: React.MutableRefObject<ParticleSystem | null>; onDone: () => void }) {
  const open = () => {
    const scene = document.querySelector('.scene-door');
    if (!scene || scene.classList.contains('open')) return;
    scene.classList.add('open');
    const rect = (scene.querySelector('.door-knob') as HTMLElement)?.getBoundingClientRect();
    if (rect) setTimeout(() => spark.current?.burst(rect.left, rect.top + 8, 22, 1), 1200);
    setTimeout(onDone, DOOR_DURATION);
  };

  return (
    <div className="scene scene-door" onClick={open}>
      <div className="door-frame">
        <div className="door-arch" />
        <div className="door-light" />
        <div className="door">
          <div className="door-face" />
          <div className="door-knob" />
        </div>
      </div>
    </div>
  );
}
