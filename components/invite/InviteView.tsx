'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { DesignId, WeddingData } from '@/lib/config';
import { formatEventDate } from '@/lib/config';
import { DESIGN_TOKENS, DESIGN_FONT, DESIGN_BG, FRAME_ZONE, isDarkMapDesign } from '@/lib/designs';
import { tr } from '@/lib/i18n';
import BackdropArt from '@/components/designs/BackdropArt';
import DesignEmblem from '@/components/designs/DesignEmblem';
import Hearts from './Hearts';
import Countdown from './Countdown';
import MusicToggle from './MusicToggle';
import MapEmbed from './MapEmbed';
import GalleryView from './GalleryView';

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
  const wazeUrl = `https://waze.com/ul?ll=${data.lat.toFixed(6)},${data.lng.toFixed(6)}`;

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
    if (preview) return;
    // altda ola biləcək zolaq body fonu ilə eyni rəngdə olsun — görünməz olur
    const tk = DESIGN_TOKENS[data.design] || DESIGN_TOKENS.modern;
    document.body.style.background = tk['--paper'] || '#FAF7F2';
  }, [data.design, preview]);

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

  const zone = FRAME_ZONE[data.design] ?? null;
  const [imgSize, setImgSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    if (!zone) return;
    let alive = true;
    const im = new Image();
    im.onload = () => { if (alive) setImgSize({ w: im.naturalWidth, h: im.naturalHeight }); };
    im.onerror = () => { if (alive) setImgSize(null); };
    im.src = DESIGN_BG[data.design]?.local || '';
    return () => { alive = false; };
  }, [data.design, zone]);

  const applyFrameZone = useCallback(() => {
    const root = rootRef.current;
    if (!root || !zone) return;
    if (!imgSize) {
      root.style.removeProperty('--fz-t');
      root.style.removeProperty('--fz-r');
      root.style.removeProperty('--fz-b');
      root.style.removeProperty('--fz-l');
      return;
    }
    const bgEl = root.querySelector<HTMLElement>('.design-bg');
    const rect = (bgEl || root).getBoundingClientRect();
    const boxW = rect.width || window.innerWidth;
    const boxH = rect.height || window.innerHeight;
    // object-fit: cover riyaziyyatı
    const scale = Math.max(boxW / imgSize.w, boxH / imgSize.h);
    const dispW = imgSize.w * scale;
    const dispH = imgSize.h * scale;
    const offX = (boxW - dispW) / 2;
    const offY = (boxH - dispH) / 2;
    const px = (fx: number) => offX + (dispW * fx) / 100;
    const py = (fy: number) => offY + (dispH * fy) / 100;
    const t0 = Math.max(py(zone.y0), 0);
    const b0 = Math.max(boxH - py(zone.y1), 0);
    const l0 = Math.max(px(zone.x0), 0);
    const r0 = Math.max(boxW - px(zone.x1), 0);
    root.style.setProperty('--fz-t', `${Math.round(t0)}px`);
    root.style.setProperty('--fz-r', `${Math.round(r0)}px`);
    root.style.setProperty('--fz-b', `${Math.round(b0)}px`);
    root.style.setProperty('--fz-l', `${Math.round(l0)}px`);
  }, [imgSize, zone]);

  useEffect(() => {
    if (!zone) return;
    applyFrameZone();
    const bgEl = rootRef.current?.querySelector<HTMLElement>('.design-bg');
    let ro: ResizeObserver | null = null;
    if ('ResizeObserver' in window && bgEl) {
      ro = new ResizeObserver(applyFrameZone);
      ro.observe(bgEl);
    }
    window.addEventListener('resize', applyFrameZone);
    const id = window.setTimeout(applyFrameZone, 350);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', applyFrameZone);
      window.clearTimeout(id);
    };
  }, [applyFrameZone, zone]);

  const leafTone = useMemo(() => {
    const map: Record<string, string> = {
      lilac: 'var(--accent)',
      emerald: '#2C5A42'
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

      <main className={`invite-main ${zone ? 'frame-zone' : ''}`}>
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

        {(data.design === 'memories' || data.design === 'album' || data.design === 'cinema') && (
          <GalleryView design={data.design} gallery={data.gallery} />
        )}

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
            <span>{data.lang === 'az' ? `Giriş saat ${data.time || '18:00'}` : `Doors open ${data.time || '18:00'}`}</span>
          </p>
          <p className="venue-row">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--gold-deep)" strokeWidth="1.8" strokeLinecap="round">
              <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.6" />
            </svg>
            <span>{safePlace || safeVenue}</span>
          </p>
          {!hideMap && <MapEmbed lat={data.lat} lng={data.lng} mapsUrl={mapsUrl} lang={data.lang} dark={isDarkMapDesign(data.design)} />}
          <div className="venue-actions">
            <a className="btn-map" href={mapsUrl} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-6.6-5.3-6.6-10.4A6.6 6.6 0 0 1 12 4.4a6.6 6.6 0 0 1 6.6 6.2C18.6 15.7 12 21 12 21z" /><circle cx="12" cy="10.6" r="2.3" /></svg>
              {t.mapsBtn}
            </a>
            <a className="btn-map" href={wazeUrl} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3.7 11.6 20.3 4.2l-7.4 16.6-2.2-6.6-6.6-2.2z" /><path d="M10.7 14.2 20.3 4.2" /></svg>
              {t.wazeBtn}
            </a>
          </div>
        </section>

        <footer className="inv-footer reveal">
          <p>{t.footerLine}</p>
          <p><span className="amp">{names}</span></p>
          <p className="inv-footer-date">{dateStr}</p>
        </footer>
      </main>

      {!preview && <MusicToggle musicUrl={data.musicUrl} lang={data.lang} musicStart={data.musicStart ?? 0} />}
    </div>
  );
}

function OrnamentSvg({ design }: { design: DesignId }) {
  if (design === 'royal') return <RoyalOrnament />;
  if (design === 'champagne') return <BowOrnament />;
  if (design === 'pinkbow') return <PinkVineOrnament />;
  if (design === 'embroidery') return <StitchOrnament />;
  if (design === 'swan') return <SwanLaurelOrnament />;
  if (design === 'linenarch') return <ArchLineOrnament />;
  if (design === 'ribbon') return <RibbonOrnament />;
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

function PinkVineOrnament() {
  return (
    <svg viewBox="0 0 240 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 16 C40 8 60 24 96 16 M144 16 C180 8 200 24 236 16" stroke="var(--accent)" strokeWidth="1.1" strokeLinecap="round" />
      <ellipse cx="48" cy="14" rx="3" ry="5" transform="rotate(-24 48 14)" fill="var(--accent)" opacity="0.55" />
      <ellipse cx="192" cy="14" rx="3" ry="5" transform="rotate(24 192 14)" fill="var(--accent)" opacity="0.55" />
      <path d="M120 16 C118 13.4 114.6 14 114.6 16.6 C114.6 18.6 116.8 20.4 120 22 C123.2 20.4 125.4 18.6 125.4 16.6 C125.4 14 122 13.4 120 16 Z" fill="var(--gold)" />
      <circle cx="104" cy="16" r="1.9" fill="var(--gold)" opacity="0.8" />
      <circle cx="136" cy="16" r="1.9" fill="var(--gold)" opacity="0.8" />
      <path d="M92 16 C96 12 100 12 102 15 M148 16 C144 12 140 12 138 15" stroke="var(--accent)" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

function StitchOrnament() {
  return (
    <svg viewBox="0 0 240 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 15 H92 M148 15 H236" stroke="var(--gold)" strokeWidth="1.2" strokeDasharray="5 4" strokeLinecap="round" />
      <circle cx="104" cy="15" r="2" fill="var(--accent)" />
      <circle cx="136" cy="15" r="2" fill="var(--accent)" />
      <path d="M110 15 h4 M126 15 h4" stroke="var(--gold)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2.5 2.5" />
      <path d="M120 9 C118.4 7 115.4 7.6 115.4 10 C115.4 11.8 117.6 13.4 120 14.6 C122.4 13.4 124.6 11.8 124.6 10 C124.6 7.6 121.6 7 120 9 Z" fill="var(--gold)" />
      <circle cx="98" cy="10" r="1.4" fill="var(--accent)" opacity="0.7" />
      <circle cx="142" cy="10" r="1.4" fill="var(--accent)" opacity="0.7" />
      <circle cx="98" cy="20" r="1.4" fill="var(--accent)" opacity="0.7" />
      <circle cx="142" cy="20" r="1.4" fill="var(--accent)" opacity="0.7" />
    </svg>
  );
}

function SwanLaurelOrnament() {
  return (
    <svg viewBox="0 0 240 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 16 H86 M154 16 H236" stroke="var(--gold)" strokeWidth="1" />
      <path d="M92 22 C98 18 102 12 102 6 M148 22 C142 18 138 12 138 6" stroke="var(--accent)" strokeWidth="1.1" strokeLinecap="round" />
      <g fill="var(--accent)" opacity="0.65">
        <ellipse cx="96" cy="18" rx="2.2" ry="4" transform="rotate(-38 96 18)" />
        <ellipse cx="99" cy="12" rx="2.2" ry="4" transform="rotate(-58 99 12)" />
        <ellipse cx="144" cy="18" rx="2.2" ry="4" transform="rotate(38 144 18)" />
        <ellipse cx="141" cy="12" rx="2.2" ry="4" transform="rotate(58 141 12)" />
      </g>
      <path d="M120 12 C118 9.4 114.6 10 114.6 12.6 C114.6 14.6 116.8 16.4 120 18 C123.2 16.4 125.4 14.6 125.4 12.6 C125.4 10 122 9.4 120 12 Z" fill="var(--gold)" />
      <path d="M117 20 L114 26 M123 20 L126 26" stroke="var(--gold)" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

function ArchLineOrnament() {
  return (
    <svg viewBox="0 0 240 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M80 26 V16 C80 8 88 3 120 3 C152 3 160 8 160 16 V26" stroke="var(--gold)" strokeWidth="1.4" />
      <path d="M88 26 V17 C88 11 95 7.5 120 7.5 C145 7.5 152 11 152 17 V26" stroke="var(--gold)" strokeWidth="0.9" opacity="0.6" />
      <circle cx="120" cy="17" r="2" fill="var(--burgundy)" />
      <path d="M64 22 C70 19 74 15 76 10 M176 22 C170 19 166 15 164 10" stroke="var(--accent)" strokeWidth="1.1" strokeLinecap="round" opacity="0.75" />
      <ellipse cx="70" cy="16" rx="2.2" ry="3.8" transform="rotate(-32 70 16)" fill="var(--accent)" opacity="0.6" />
      <ellipse cx="170" cy="16" rx="2.2" ry="3.8" transform="rotate(32 170 16)" fill="var(--accent)" opacity="0.6" />
    </svg>
  );
}

function RibbonOrnament() {
  return (
    <svg viewBox="0 0 240 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 15 H88 M152 15 H236" stroke="var(--gold)" strokeWidth="1" />
      <g stroke="var(--gold)" strokeWidth="1.4" fill="none" strokeLinejoin="round">
        <path d="M120 15 C114 10 106 8 104 12 C102.5 15 107 18 113 17 C109 19 107 22 109 24 C112 26 118 21 120 17 C122 21 128 26 131 24 C133 22 131 19 127 17 C133 18 137.5 15 136 12 C134 8 126 10 120 15 Z" />
        <circle cx="120" cy="15" r="2.2" fill="var(--gold)" stroke="none" />
      </g>
      <ellipse cx="98" cy="12" rx="2.6" ry="4.2" transform="rotate(-28 98 12)" fill="var(--accent)" opacity="0.6" />
      <ellipse cx="142" cy="12" rx="2.6" ry="4.2" transform="rotate(28 142 12)" fill="var(--accent)" opacity="0.6" />
      <circle cx="104" cy="20" r="1.6" fill="var(--accent)" opacity="0.7" />
      <circle cx="136" cy="20" r="1.6" fill="var(--accent)" opacity="0.7" />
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
