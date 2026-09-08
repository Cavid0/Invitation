'use client';

import type { ParticleSystem } from './particles';

const GIFT_DURATION = 3600;

export default function OpeningGift({ spark, onDone }: { spark: React.MutableRefObject<ParticleSystem | null>; onDone: () => void }) {
  const open = (pt?: { x: number; y: number }) => {
    const scene = document.querySelector('.scene-gift');
    if (!scene || scene.classList.contains('open')) return;
    const bow = scene.querySelector('.gift-bow') as HTMLElement;
    const rect = bow?.getBoundingClientRect();
    const x = pt?.x ?? (rect ? rect.left + rect.width / 2 : window.innerWidth / 2);
    const y = pt?.y ?? (rect ? rect.top + rect.height / 2 : window.innerHeight / 2);
    spark.current?.burst(x, y, 34, 1.35);
    setTimeout(() => spark.current?.burst(x, y + 20, 24, 1.1), 220);
    setTimeout(() => spark.current?.burst(x, window.innerHeight / 2, 20, 0.9), 820);
    scene.classList.add('open');
    setTimeout(onDone, GIFT_DURATION);
  };

  return (
    <div className="scene scene-gift" onClick={(e) => open({ x: e.clientX, y: e.clientY })}>
      <div className="gift-wrap grain">
        <div className="gift-shadow" />
        <div className="gift-card">
          <div className="gift-card-inner grain">
            <div className="gift-card-frame" />
            <svg viewBox="0 0 60 32" aria-hidden="true">
              <path d="M30 26 C22 20 16 15.6 16 10.6 C16 7 19 5 22 5 C25 5 28.4 6.8 30 9.4 C31.6 6.8 35 5 38 5 C41 5 44 7 44 10.6 C44 15.6 38 20 30 26 Z" fill="#C9A24B" />
              <path d="M8 29 H52" stroke="#C9A24B" strokeWidth="0.8" />
            </svg>
          </div>
        </div>
        <div className="gift-inner-glow" />
        <div className="gift-cone" aria-hidden="true" />
        <i className="gift-dust d1" aria-hidden="true" />
        <i className="gift-dust d2" aria-hidden="true" />
        <i className="gift-dust d3" aria-hidden="true" />
        <i className="gift-dust d4" aria-hidden="true" />
        <div className="gift-shimmer" aria-hidden="true" />
        <div className="gift-box">
          <div className="gift-box-side l" />
          <div className="gift-box-side r" />
          <div className="gift-ribbon-v" />
          <div className="gift-ribbon-h" />
        </div>
        <div className="gift-lid">
          <div className="gift-lip" />
          <div className="gift-lid-ribbon" />
          <div className="gift-bow">
            <svg viewBox="0 0 130 76" aria-hidden="true">
              <defs>
                <linearGradient id="gbow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#EAD9A0" />
                  <stop offset="0.42" stopColor="#C9A24B" />
                  <stop offset="1" stopColor="#8F6D26" />
                </linearGradient>
              </defs>
              <path d="M62 40 C42 8 8 10 9 31 C10 47 40 50 62 41 Z" fill="url(#gbow)" stroke="#7A5A1E" strokeWidth="1.1" />
              <path d="M68 40 C88 8 122 10 121 31 C120 47 90 50 68 41 Z" fill="url(#gbow)" stroke="#7A5A1E" strokeWidth="1.1" />
              <path d="M60 44 C52 56 46 66 41 76 L54 76 C58 66 61 55 62 47 Z" fill="url(#gbow)" stroke="#7A5A1E" strokeWidth="1" />
              <path d="M70 44 C78 56 84 66 89 76 L76 76 C72 66 69 55 68 47 Z" fill="url(#gbow)" stroke="#7A5A1E" strokeWidth="1" />
              <rect x="57" y="34" width="16" height="16" rx="5" fill="url(#gbow)" stroke="#7A5A1E" strokeWidth="1.1" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
