'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Lang } from '@/lib/config';
import { tr } from '@/lib/i18n';

export default function Countdown({ dateISO, time, lang }: { dateISO: string; time: string; lang: Lang }) {
  const t = tr(lang);
  const target = useMemo(() => new Date(`${dateISO}T${time || '18:00'}:00`).getTime(), [dateISO, time]);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const iv = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(iv);
  }, []);

  const diff = now === null ? 0 : Math.max(0, target - now);
  const s = Math.floor(diff / 1000);
  const pad = (n: number) => (n < 10 ? '0' : '') + n;
  const cells = [
    { v: now === null ? '00' : String(Math.floor(s / 86400)), l: t.days },
    { v: pad(Math.floor((s % 86400) / 3600)), l: t.hours },
    { v: pad(Math.floor((s % 3600) / 60)), l: t.minutes },
    { v: pad(s % 60), l: t.seconds }
  ];

  return (
    <section className="countdown-card reveal">
      <h2 className="cd-title">{t.countdownTitle}</h2>
      <div className="cd-grid">
        {cells.map((c, i) => (
          <div className="cd-cell" key={i}>
            <div className="cd-num">{c.v}</div>
            <div className="cd-label">{c.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
