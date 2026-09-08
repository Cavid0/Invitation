'use client';

import { WeddingData } from '@/lib/config';
import { tr } from '@/lib/i18n';
import './transitions.css';

export default function GoldenTransition({ data, onGo }: { data: WeddingData; onGo: () => void }) {
  const t = tr(data.lang);
  return (
    <div className="gtrans show">
      <svg className="trans-heart" viewBox="0 0 24 24" fill="url(#tg)">
        <defs>
          <linearGradient id="tg" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E8D5A3" />
            <stop offset="0.5" stopColor="#C9A24B" />
            <stop offset="1" stopColor="#8F6D26" />
          </linearGradient>
        </defs>
        <path d="M12 21C6 16 2 12.5 2 8.6 2 5.8 4.2 4 6.6 4c2 0 3.6 1.1 4.4 2.7h2C13.8 5.1 15.4 4 17.4 4 19.8 4 22 5.8 22 8.6c0 3.9-4 7.4-10 12.4z" />
      </svg>
      <div className="trans-names">{data.groom} & {data.bride}</div>
      <p className="trans-sub">{t.transSubtitle}</p>
      <button className="trans-scroll" type="button" onClick={onGo}>
        <svg viewBox="0 0 18 30" fill="none" stroke="#D9BC7A" strokeWidth="1.6" strokeLinecap="round">
          <path d="M9 2 V24" />
          <path d="M3 19 L9 26 L15 19" />
        </svg>
        {data.lang === 'az' ? 'Keç' : 'Go'}
      </button>
    </div>
  );
}
