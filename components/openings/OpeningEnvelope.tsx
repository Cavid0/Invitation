'use client';

import type { ParticleSystem } from './particles';

const ENVELOPE_DURATION = 3400;

export default function OpeningEnvelope({ monogram, spark, onDone }: { monogram?: string; spark: React.MutableRefObject<ParticleSystem | null>; onDone: () => void }) {
  const open = (pt?: { x: number; y: number }) => {
    const scene = document.querySelector('.scene-env');
    const seal = scene?.querySelector('.env-seal') as HTMLElement;
    if (!scene || !seal || scene.classList.contains('open')) return;
    const rect = seal.getBoundingClientRect();
    const x = pt?.x ?? rect.left + rect.width / 2;
    const y = pt?.y ?? rect.top + rect.height / 2;
    spark.current?.burst(x, y, 36, 1.3);
    setTimeout(() => spark.current?.burst(x, y - 12, 22, 0.95), 200);
    seal.classList.remove('pulse');
    seal.classList.add('broken');
    setTimeout(() => scene.classList.add('open'), 240);
    setTimeout(onDone, ENVELOPE_DURATION);
  };

  const mono = (monogram || 'B&G').replace('&', '&');

  return (
    <div className="scene scene-env" onClick={(e) => open({ x: e.clientX, y: e.clientY })}>
      <div className="env-ambient" aria-hidden="true" />
      <div className="env-wrap grain">
        <div className="env-sheen-sweep" aria-hidden="true" />
        <div className="envelope">
          <div className="env-back grain" />
          <div className="env-card">
            <div className="env-card-inner grain">
              <div className="env-card-frame" />
              <div className="env-card-orn">
                <svg viewBox="0 0 120 74" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <text x="60" y="26" textAnchor="middle" fontSize="17" fontFamily="Georgia, 'Times New Roman', serif" fill="#96762E" letterSpacing="1.5">{mono}</text>
                  <path d="M60 36 C57.4 32.8 52.4 33.6 52.4 37.2 C52.4 40 56 42.6 60 45 C64 42.6 67.6 40 67.6 37.2 C67.6 33.6 62.6 32.8 60 36 Z" fill="#C9A24B" />
                  <path d="M18 56 H102" stroke="#C9A24B" strokeWidth="0.8" />
                  <path d="M30 62 H90" stroke="#C9A24B" strokeWidth="0.8" />
                  <circle cx="60" cy="68" r="2.2" fill="#C9A24B" />
                </svg>
              </div>
            </div>
          </div>
          <div className="env-front grain" />
          <div className="env-flap">
            <div className="flap-face flap-front grain" />
            <div className="flap-face flap-back grain" />
          </div>
          <div className="env-seal pulse">
            <svg viewBox="0 0 40 36" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <filter id="waxRough" x="-20%" y="-20%" width="140%" height="140%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" seed="7" result="noise" />
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" />
                </filter>
                <radialGradient id="waxSheen" cx="0.34" cy="0.26" r="0.8">
                  <stop offset="0" stopColor="#F0DFAE" />
                  <stop offset="0.38" stopColor="#C9A24B" />
                  <stop offset="0.78" stopColor="#96762E" />
                  <stop offset="1" stopColor="#6E541E" />
                </radialGradient>
              </defs>
              <g filter="url(#waxRough)">
                <path d="M20 33 C11 26 4.5 21 4.5 13.5 4.5 8.6 8.2 6 11.9 6 c3.4 0 6.2 1.9 8.1 4.6 C21.9 7.9 24.7 6 28.1 6 31.8 6 35.5 8.6 35.5 13.5 35.5 21 29 26 20 33 Z" fill="url(#waxSheen)" />
                <path d="M20 31.4 C12.2 25.2 6.4 20.6 6.4 13.8 6.4 9.6 9.4 7.4 12.4 7.4 c3 0 5.6 1.7 7.6 4.4 2-2.7 4.6-4.4 7.6-4.4 3 0 6 2.2 6 6.4 0 6.8-5.8 11.4-13.6 17.6 Z" fill="none" stroke="rgba(58, 40, 10, 0.35)" strokeWidth="0.7" />
              </g>
              <text x="20" y="24.5" textAnchor="middle" fontSize="9" fontFamily="Georgia, serif" fill="#F6ECD4" style={{ filter: 'drop-shadow(0 0.5px 0.5px rgba(70, 50, 12, 0.8))' }}>{mono}</text>
            </svg>
            <i className="seal-half l" />
            <i className="seal-half r" />
          </div>
        </div>
      </div>
    </div>
  );
}
