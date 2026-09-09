'use client';

import { useEffect, useMemo, useRef } from 'react';
import type { DesignId, WeddingData } from '@/lib/config';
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
  hideMap?: boolean;
}

export default function InviteView({ data, preview = false, enter = false, hideMap = false }: InviteViewProps) {
  const t = tr(data.lang);
  const names = `${data.groom} & ${data.bride}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${data.lat.toFixed(6)},${data.lng.toFixed(6)}`;

  const looksLikeUrl = (s?: string) => !!s && (/https?:\/\//i.test(s) || /\b[a-z0-9-]+\.(com|net|org|az|io|gl|app|ru|me)\b/i.test(s) || /^maps\.app\.goo\.gl/i.test(s.trim()));
  const safeVenue = looksLikeUrl(data.venueName) ? '' : (data.venueName || '');
  const rawPlace = data.placeQuery ? data.placeQuery.split(',')[0] : '';
  const safePlace = looksLikeUrl(rawPlace) ? '' : rawPlace;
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
            <OrnamentSvg design={data.design} />
          </div>
        </header>

        <section className="emblem-section reveal">
          <DesignEmblem design={data.design} initials={initials} />
        </section>

        <Countdown dateISO={data.dateISO} time={data.time} lang={data.lang} />

        <section className="venue-card reveal">
          <h2 className="venue-title">{data.lang === 'az' ? 'Məkan' : 'Venue'}</h2>
          <p className="venue-date">{dateStr}</p>
          <p className="venue-place">{safeVenue || safePlace}</p>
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
            <span>{safePlace || safeVenue}</span>
          </p>
          {!hideMap && <MapEmbed lat={data.lat} lng={data.lng} mapsUrl={mapsUrl} lang={data.lang} />}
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

function OrnamentSvg({ design }: { design: DesignId }) {
  if (design === 'deco') return <DecoOrnament />;
  if (design === 'royal') return <RoyalOrnament />;
  if (design === 'champagne') return <BowOrnament />;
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

function DecoOrnament() {
  return (
    <svg viewBox="0 0 240 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 15 H84 M156 15 H236" stroke="var(--gold)" strokeWidth="1.1" />
      <path d="M10 20 L20 20 M220 20 L230 20 M14 10 L20 10 M220 10 L226 10" stroke="var(--gold)" strokeWidth="0.8" opacity="0.7" />
      <path d="M96 15 C94.4 13 91.4 13.6 91.4 16 C91.4 17.8 93.6 19.4 96 20.8 C98.4 19.4 100.6 17.8 100.6 16 C100.6 13.6 97.6 13 96 15 Z" fill="var(--gold)" />
      <path d="M144 15 C142.4 13 139.4 13.6 139.4 16 C139.4 17.8 141.6 19.4 144 20.8 C146.4 19.4 148.6 17.8 148.6 16 C148.6 13.6 145.6 13 144 15 Z" fill="var(--gold)" opacity="0.85" />
      <path d="M104 15 h4 M132 15 h4" stroke="var(--gold)" strokeWidth="1.2" />
      <path d="M108 8 l4 6 l-4 6 l-4 -6 Z M132 8 l4 6 l-4 6 l-4 -6 Z" stroke="var(--gold)" strokeWidth="0.9" opacity="0.75" />
    </svg>
  );
}

function RoyalOrnament() {
  return (
    <svg viewBox="0 0 240 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 16 H74 M166 16 H236" stroke="var(--gold)" strokeWidth="1" />
      <path d="M120 6 L112 -2 L118 2 L120 -4 L122 2 L128 -2 Z" fill="var(--gold)" transform="translate(0,10)" />
      <path d="M112 22 C112 18 114.5 15.5 118 15.5 C119 15.5 119.8 16.2 119.5 17 C118.8 16.4 117.4 16.8 117.4 18.2 C117.4 19.6 119 20.7 120 21.5 C121 20.7 122.6 19.6 122.6 18.2 C122.6 16.8 121.2 16.4 120.5 17 C120.2 16.2 121 15.5 122 15.5 C125.5 15.5 128 18 128 22 C128 26.5 123 29.5 120 31.5 C117 29.5 112 26.5 112 22 Z" fill="var(--gold)" />
      <path d="M84 24 C90 21 94 18 96 14 M156 24 C150 21 146 18 144 14" stroke="var(--gold)" strokeWidth="1" opacity="0.7" />
      <ellipse cx="88" cy="20" rx="2.4" ry="5" transform="rotate(-30 88 20)" fill="var(--gold)" opacity="0.6" />
      <ellipse cx="152" cy="20" rx="2.4" ry="5" transform="rotate(30 152 20)" fill="var(--gold)" opacity="0.6" />
    </svg>
  );
}

function BowOrnament() {
  return (
    <svg viewBox="0 0 240 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 15 H88 M152 15 H236" stroke="var(--gold)" strokeWidth="1" />
      <g stroke="var(--gold)" strokeWidth="1.4" fill="none" strokeLinejoin="round">
        <path d="M120 15 C112 10 104 8 102 12 C100.5 15 106 18 112 17 C108 19 106 22 108 24 C111 26 117 21 120 17 C123 21 129 26 132 24 C134 22 132 19 128 17 C134 18 139.5 15 138 12 C136 8 128 10 120 15 Z" />
        <circle cx="120" cy="15" r="2.4" fill="var(--gold)" stroke="none" />
        <path d="M117 19 L114 26 M123 19 L126 26" strokeLinecap="round" opacity="0.8" />
      </g>
      <path d="M96 10 C95 8.4 92.8 8.8 92.8 10.5 C92.8 11.8 94.3 13 96 14 C97.7 13 99.2 11.8 99.2 10.5 C99.2 8.8 97 8.4 96 10 Z" fill="var(--gold)" opacity="0.7" />
      <path d="M144 10 C143 8.4 140.8 8.8 140.8 10.5 C140.8 11.8 142.3 13 144 14 C145.7 13 147.2 11.8 147.2 10.5 C147.2 8.8 145 8.4 144 10 Z" fill="var(--gold)" opacity="0.7" />
    </svg>
  );
}
