'use client';

import { useEffect, useMemo, useRef } from 'react';
import type { WeddingData } from '@/lib/config';
import { formatEventDate } from '@/lib/config';
import { DESIGN_TOKENS, DESIGN_FONT } from '@/lib/designs';
import { tr } from '@/lib/i18n';
import BackdropArt from '@/components/designs/BackdropArt';
import DesignEmblem from '@/components/designs/DesignEmblem';
import Hearts from './Hearts';
import Countdown from './Countdown';
import MusicToggle from './MusicToggle';
import MapEmbed from './MapEmbed';

interface InviteViewProps {
  data: WeddingData;
  preview?: boolean;
  enter?: boolean;
}

export default function InviteView({ data, preview = false, enter = false }: InviteViewProps) {
  const t = tr(data.lang);
  const names = `${data.groom} & ${data.bride}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${data.lat.toFixed(6)},${data.lng.toFixed(6)}`;
  const dateStr = formatEventDate(data.dateISO, data.time, data.lang);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (preview) return;
    document.title = `${names} — ${data.lang === 'az' ? 'Dəvət' : 'Invitation'}`;
  }, [names, data.lang, preview]);

  useEffect(() => {
    if (preview) {
      rootRef.current?.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
      return;
    }
    const els = rootRef.current?.querySelectorAll('.reveal');
    if (!els || !('IntersectionObserver' in window)) {
      els?.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [preview]);

  const leafTone = useMemo(() => {
    const map: Record<string, string> = {
      lilac: 'var(--accent)',
      emerald: '#2C5A42',
      photobg: 'var(--gold)'
    };
    return map[data.design] || '#8FA37F';
  }, [data.design]);

  const vars = {
    ...DESIGN_TOKENS[data.design],
    '--accent-leaf': leafTone
  } as React.CSSProperties;

  const initials = `${(data.groom.trim()[0] || 'B').toUpperCase()}&${(data.bride.trim()[0] || 'G').toUpperCase()}`;

  return (
    <div
      ref={rootRef}
      className={`invite ${preview ? 'is-preview' : ''} ${enter ? 'invite-enter' : ''}`}
      data-design={data.design}
      style={vars}
    >
      {!preview && <Hearts color="var(--gold)" />}
      <BackdropArt design={data.design} />

      <main className="invite-main">
        <header className="inv-header reveal in">
          <p className="inv-eyebrow">{t.guestsEyebrow}</p>
          <h1 className={`inv-names ${DESIGN_FONT[data.design]}`}>{names}</h1>
          <p className="inv-subtitle">{t.transSubtitle}</p>
          <div className="ornament" aria-hidden="true">
            <OrnamentSvg />
          </div>
        </header>

        <section className="emblem-section reveal">
          <DesignEmblem design={data.design} initials={initials} />
        </section>

        <Countdown dateISO={data.dateISO} time={data.time} lang={data.lang} />

        <section className="venue-card reveal">
          <h2 className="venue-title">{data.lang === 'az' ? 'Məkan' : 'Venue'}</h2>
          <p className="venue-date">{dateStr}</p>
          <p className="venue-place">{data.venueName}</p>
          <div className="venue-divider" aria-hidden="true" />
          <p className="venue-row">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--gold-deep)" strokeWidth="1.8" strokeLinecap="round">
              <rect x="3" y="5" width="18" height="16" rx="3" />
              <path d="M3 10h18M8 3v4M16 3v4" />
            </svg>
            <span>{data.lang === 'az' ? 'Giriş saat 18:00' : `Doors open ${data.time}`}</span>
          </p>
          <p className="venue-row">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--gold-deep)" strokeWidth="1.8" strokeLinecap="round">
              <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.6" />
            </svg>
            <span>{data.placeQuery ? data.placeQuery.split(',')[0] : data.venueName}</span>
          </p>
          <MapEmbed lat={data.lat} lng={data.lng} mapsUrl={mapsUrl} lang={data.lang} />
          <a className="btn-map" href={mapsUrl} target="_blank" rel="noopener noreferrer">
            📍 {t.mapsBtn}
          </a>
        </section>

        <footer className="inv-footer reveal">
          <p>{t.footerLine}</p>
          <p><span className="amp">{names}</span></p>
          <p className="inv-footer-date">{dateStr}</p>
        </footer>
      </main>

      {!preview && <MusicToggle musicUrl={data.musicUrl} lang={data.lang} />}
    </div>
  );
}

function OrnamentSvg() {
  return (
    <svg viewBox="0 0 240 26" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 13 H88" stroke="var(--gold)" strokeWidth="1" />
      <path d="M152 13 H236" stroke="var(--gold)" strokeWidth="1" />
      <path d="M120 5.5 C117 3.5 113.5 5 113.5 7.6 C113.5 10 117.5 12.6 120 14 C122.5 12.6 126.5 10 126.5 7.6 C126.5 5 123 3.5 120 5.5 Z" fill="var(--gold)" />
      <circle cx="104" cy="13" r="1.8" fill="var(--gold)" />
      <circle cx="136" cy="13" r="1.8" fill="var(--gold)" />
      <path d="M96 13 c3 -4 6 -4 8 0" stroke="var(--gold)" strokeWidth="0.9" />
      <path d="M144 13 c3 -4 6 -4 8 0" stroke="var(--gold)" strokeWidth="0.9" />
    </svg>
  );
}
