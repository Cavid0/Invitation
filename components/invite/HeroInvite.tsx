'use client';

import { useId } from 'react';
import type { CSSProperties } from 'react';
import type { WeddingData } from '@/lib/config';
import { heroBackdrop, heroEmblem } from '@/lib/heroArt';
import type { HeroDesign } from '@/lib/heroArt';
import { tr } from '@/lib/i18n';
import { useCountdown } from './useCountdown';
import './hero.css';

const WITH_PANEL: HeroDesign[] = ['glow', 'lilac', 'rings'];
const NAME_LENGTH: Partial<Record<HeroDesign, number>> = { modern: 6.5, gold: 8, shebeke: 8, buta: 8.5 };

export default function HeroInvite({ design, data, date, place }: { design: HeroDesign; data: WeddingData; date: string; place: string }) {
  const id = useId().replace(/:/g, '');
  const t = tr(data.lang);
  const cells = useCountdown(data.dateISO, data.time, data.lang);
  const emblem = heroEmblem(design);
  const longest = Math.max(data.groom.length, data.bride.length);
  const fit = Math.max(0.4, Math.min(1, (NAME_LENGTH[design] ?? 9.5) / longest));

  return (
    <section className={`inv d-${design} ${WITH_PANEL.includes(design) ? 'pn' : ''}`} style={{ '--fit': fit } as CSSProperties}>
      <div className="bk" aria-hidden="true" dangerouslySetInnerHTML={{ __html: heroBackdrop(design, id) }} />
      <div className="col">
        <p className="ey">{t.guestsEyebrow}</p>
        <h1 className="nm">
          <span>{data.groom}</span>
          <i>&amp;</i>
          <span>{data.bride}</span>
        </h1>
        <p className="sb">{t.transSubtitle}</p>
        {emblem && <div className="em" aria-hidden="true" dangerouslySetInnerHTML={{ __html: emblem }} />}
        <div className="box">
          <p className="ct">{t.countdownTitle}</p>
          <div className="cd">
            {cells.map((c) => (
              <div key={c.label}>
                <b>{c.value}</b>
                <small>{c.label}</small>
              </div>
            ))}
          </div>
          <p className="vn">
            <b>{date}</b>
            {place}
          </p>
        </div>
      </div>
    </section>
  );
}
