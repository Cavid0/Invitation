'use client';

import type { ParticleSystem } from './particles';

const ENVELOPE_DURATION = 3400;

export default function OpeningEnvelope({ monogram, spark, onDone }: { monogram?: string; spark: React.MutableRefObject<ParticleSystem | null>; onDone: () => void }) {
  const open = () => {
    const scene = document.querySelector('.scene-env');
    const seal = scene?.querySelector('.env-seal') as HTMLElement;
    if (!scene || !seal || scene.classList.contains('open')) return;
    const rect = seal.getBoundingClientRect();
    spark.current?.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 36, 1.3);
    setTimeout(() => spark.current?.burst(rect.left + rect.width / 2, rect.top + rect.height / 2 - 10, 22, 0.95), 200);
    seal.classList.remove('pulse');
    seal.classList.add('broken');
    setTimeout(() => scene.classList.add('open'), 240);
    setTimeout(onDone, ENVELOPE_DURATION);
  };

  return (
    <div className="scene scene-env" onClick={open}>
      <div className="env-ambient" aria-hidden="true" />
      <div className="env-wrap grain">
        <div className="envelope">
          <div className="env-back grain" />
          <div className="env-card">
            <div className="env-card-inner grain">
              <div className="env-card-frame" />
              <div className="env-card-orn">
                <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M60 14 C55 8.5 46.5 10 46.5 16 C46.5 21 54.5 26.5 60 30 C65.5 26.5 73.5 21 73.5 16 C73.5 10 65 8.5 60 14 Z" fill="#C9A24B" />
                  <path d="M18 38 H102" stroke="#C9A24B" strokeWidth="0.8" />
                  <path d="M30 44 H90" stroke="#C9A24B" strokeWidth="0.8" />
                  <circle cx="60" cy="50" r="2.4" fill="#C9A24B" />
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
              <path d="M20 33 C11 26 4.5 21 4.5 13.5 4.5 8.6 8.2 6 11.9 6 c3.4 0 6.2 1.9 8.1 4.6 C21.9 7.9 24.7 6 28.1 6 31.8 6 35.5 8.6 35.5 13.5 35.5 21 29 26 20 33 Z" fill="#C9A24B" />
              <text x="20" y="24.5" textAnchor="middle" fontSize="9" fontFamily="Georgia, serif" fill="#F6ECD4">{(monogram || 'B&amp;G').replace('&amp;', '&')}</text>
            </svg>
            <i className="seal-half l" />
            <i className="seal-half r" />
          </div>
        </div>
      </div>
    </div>
  );
}
