'use client';

import type { ParticleSystem } from './particles';

const GIFT_DURATION = 3000;

export default function OpeningGift({ spark, onDone }: { spark: React.MutableRefObject<ParticleSystem | null>; onDone: () => void }) {
  const open = () => {
    const scene = document.querySelector('.scene-gift');
    const bow = scene?.querySelector('.gift-bow') as HTMLElement;
    if (!scene || scene.classList.contains('open')) return;
    const rect = bow?.getBoundingClientRect();
    if (rect) spark.current?.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 30, 1.2);
    scene.classList.add('open');
    setTimeout(() => {
      if (rect) spark.current?.burst(rect.left + rect.width / 2, rect.top, 26, 1.4);
    }, 700);
    setTimeout(onDone, GIFT_DURATION);
  };

  return (
    <div className="scene scene-gift" onClick={open}>
      <div className="gift-wrap grain">
        <div className="gift-shadow" />
        <div className="gift-inner-glow" />
        <div className="gift-box" />
        <div className="gift-lid" />
        <div className="gift-bow">
          <div className="loop l" />
          <div className="loop r" />
          <div className="tail tl" />
          <div className="tail tr" />
          <div className="knot" />
        </div>
      </div>
    </div>
  );
}
