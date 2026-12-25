'use client';

import type { Lang } from '@/lib/config';
import { tr } from '@/lib/i18n';
import { useCountdown } from './useCountdown';

export default function Countdown({ dateISO, time, lang }: { dateISO: string; time: string; lang: Lang }) {
  const cells = useCountdown(dateISO, time, lang);
  return (
    <section className="countdown-card reveal">
      <h2 className="cd-title">{tr(lang).countdownTitle}</h2>
      <div className="cd-grid">
        {cells.map((c) => (
          <div className="cd-cell" key={c.label}>
            <div className="cd-num">{c.value}</div>
            <div className="cd-label">{c.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
