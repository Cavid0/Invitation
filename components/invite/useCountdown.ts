import { useEffect, useMemo, useState } from 'react';
import type { Lang } from '@/lib/config';
import { tr } from '@/lib/i18n';

const pad = (n: number) => String(n).padStart(2, '0');

export function useCountdown(dateISO: string, time: string, lang: Lang) {
  const t = tr(lang);
  const target = useMemo(() => new Date(`${dateISO}T${time || '18:00'}:00`).getTime(), [dateISO, time]);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const iv = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(iv);
  }, []);

  const left = now === null || Number.isNaN(target) ? 0 : Math.max(0, Math.floor((target - now) / 1000));
  return [
    { value: pad(Math.floor(left / 86400)), label: t.days },
    { value: pad(Math.floor((left % 86400) / 3600)), label: t.hours },
    { value: pad(Math.floor((left % 3600) / 60)), label: t.minutes },
    { value: pad(left % 60), label: t.seconds }
  ];
}
