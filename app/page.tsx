'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import 'leaflet/dist/leaflet.css';
import {
  DEFAULT_MUSIC, DEFAULT_PHOTO,
  OPENING_IDS, DESIGN_IDS,
  WeddingData, OpeningId, DesignId,
  slugify, buildShareLink
} from '@/lib/config';
import { tr } from '@/lib/i18n';

let pinIcon: import('leaflet').Icon | null = null;
async function getPinIcon() {
  if (!pinIcon) {
    const L = await import('leaflet');
    pinIcon = L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      iconSize: [25, 41], iconAnchor: [12, 41], shadowSize: [41, 41]
    });
  }
  return pinIcon;
}

const OPENING_META: Record<OpeningId, { az: string; en: string; icon: React.ReactNode }> = {
  envelope: { az: 'Zərf', en: 'Envelope', icon: <EnvelopeIcon /> },
  car: { az: 'Maşın', en: 'Car', icon: <CarIcon /> },
  curtain: { az: 'Pərdə', en: 'Curtain', icon: <CurtainIcon /> },
  gift: { az: 'Hədiyyə', en: 'Gift', icon: <GiftIcon /> },
  door: { az: 'Qapı', en: 'Door', icon: <DoorIcon /> }
};
const DESIGN_META: Record<DesignId, { az: string; en: string }> = {
  classic: { az: 'Klassik', en: 'Classic' },
  burgundy: { az: 'Burgundi', en: 'Burgundy' },
  beige: { az: 'Bej', en: 'Beige' },
  botanical: { az: 'Botanika', en: 'Botanical' },
  night: { az: 'Gecə', en: 'Night' }
};

function EnvelopeIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="#96762E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="9" width="32" height="22" rx="3" />
      <path d="M4 12 L20 24 L36 12" />
      <circle cx="20" cy="31.5" r="4.5" fill="#6B1A28" stroke="none" />
    </svg>
  );
}
function CarIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="#96762E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 25 L8 18 Q9 15 13 15 L27 15 Q31 15 33 18 L35 25 Z" />
      <circle cx="12" cy="27" r="3" />
      <circle cx="28" cy="27" r="3" />
      <path d="M2 31 H38" strokeDasharray="2 3" />
    </svg>
  );
}
function CurtainIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="#96762E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6 Q10 18 6 34" /><path d="M36 6 Q30 18 34 34" />
      <path d="M20 8 L20 32" strokeDasharray="2 3" />
      <circle cx="20" cy="34" r="2.4" fill="#C9A24B" stroke="none" />
    </svg>
  );
}
function GiftIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="#96762E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="7" y="16" width="26" height="18" rx="2" />
      <path d="M20 16 V34 M7 22 H33" />
      <path d="M20 16 C14 16 12 9 17 9 C19.5 9 20 12 20 14 C20 12 20.5 9 23 9 C28 9 26 16 20 16 Z" fill="#C9A24B" stroke="none" opacity="0.85" />
    </svg>
  );
}
function DoorIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="#96762E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 34 V10 Q9 5 14 5 H26 Q31 5 31 10 V34" />
      <circle cx="26" cy="20" r="1.8" fill="#C9A24B" stroke="none" />
      <path d="M4 34 H36" />
    </svg>
  );
}

export default function BuilderPage() {
  const [lang, setLang] = useState<'az' | 'en'>('az');
  const t = useMemo(() => tr(lang), [lang]);

  const [groom, setGroom] = useState('');
  const [bride, setBride] = useState('');
  const [dateISO, setDateISO] = useState('');
  const [time, setTime] = useState('18:00');
  const [venueName, setVenueName] = useState('');
  const [lat, setLat] = useState(40.409264);
  const [lng, setLng] = useState(49.867092);
  const [placeQuery, setPlaceQuery] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [musicUrl, setMusicUrl] = useState('');
  const [opening, setOpening] = useState<OpeningId>('envelope');
  const [design, setDesign] = useState<DesignId>('classic');
  const [slug, setSlug] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [error, setError] = useState('');
  const [created, setCreated] = useState('');
  const [copied, setCopied] = useState(false);

  const mapEl = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (!mapEl.current || mapRef.current) return;
    let cancelled = false;
    let map: import('leaflet').Map | null = null;
    (async () => {
      const L = await import('leaflet');
      if (cancelled || !mapEl.current || mapRef.current) return;
      map = L.map(mapEl.current, { center: [lat, lng], zoom: 12, zoomControl: false });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap', maxZoom: 19
    }).addTo(map);
    markerRef.current = L.marker([lat, lng], { icon: await getPinIcon(), draggable: true }).addTo(map);
    markerRef.current.on('dragend', () => {
      const p = markerRef.current!.getLatLng();
      setLat(p.lat); setLng(p.lng); setPlaceQuery('');
      reverseGeo(p.lat, p.lng);
    });
    map.on('click', (e: L.LeafletMouseEvent) => {
      setLat(e.latlng.lat); setLng(e.latlng.lng); setPlaceQuery('');
      markerRef.current!.setLatLng(e.latlng);
      reverseGeo(e.latlng.lat, e.latlng.lng);
    });
      mapRef.current = map;
      setTimeout(() => map?.invalidateSize(), 250);
    })();
    return () => {
      cancelled = true;
      map?.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function reverseGeo(la: number, ln: number) {
    fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${la}&lon=${ln}&accept-language=az`)
      .then((r) => r.json())
      .then((j) => {
        const name = j?.display_name?.split(',').slice(0, 2).join(', ') || `${la.toFixed(5)}, ${ln.toFixed(5)}`;
        setPlaceQuery(name);
      })
      .catch(() => setPlaceQuery(`${la.toFixed(5)}, ${ln.toFixed(5)}`));
  }

  function searchAddress(q: string) {
    if (!q.trim()) return;
    fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(q)}`)
      .then((r) => r.json())
      .then((arr) => {
        if (arr && arr[0]) {
          const la = parseFloat(arr[0].lat), ln = parseFloat(arr[0].lon);
          setLat(la); setLng(ln); setPlaceQuery(arr[0].display_name.split(',').slice(0, 3).join(', '));
          markerRef.current?.setLatLng([la, ln]);
          mapRef.current?.setView([la, ln], 15);
        }
      })
      .catch(() => {});
  }

  const autoSlug = useMemo(
    () => slugify([groom, bride].filter(Boolean).join('-') || 'devetname'),
    [groom, bride]
  );
  const finalSlug = slugTouched ? slugify(slug) : autoSlug;

  const data: WeddingData = {
    groom: groom.trim(), bride: bride.trim(),
    dateISO, time,
    venueName: venueName.trim(),
    lat, lng, placeQuery: placeQuery.trim(),
    photoUrl: photoUrl.trim(), musicUrl: musicUrl.trim(),
    opening, design, lang
  };

  function create() {
    if (!groom.trim() || !bride.trim()) return setError(t.errNames);
    if (!dateISO) return setError(t.errDate);
    if (!venueName.trim()) return setError(t.errVenue);
    if (!finalSlug) return setError(t.errSlug);
    setError('');
    setCreated(buildShareLink(window.location.origin, finalSlug, data));
    setTimeout(() => document.getElementById('result-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
  }

  function copyLink() {
    if (!created) return;
    const done = () => { setCopied(true); setTimeout(() => setCopied(false), 2200); };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(created).then(done).catch(() => {});
    else {
      const inp = document.getElementById('linkOut') as HTMLInputElement;
      inp?.select(); document.execCommand('copy'); done();
    }
  }

  const waText = lang === 'az'
    ? `Sizi ömrümüzün ən özəl gününə dəvət edirik! 💛 ${created}`
    : `We invite you to the most special day of our lives! 💛 ${created}`;

  return (
    <div className="builder">
      <div className="builder-inner">
        <div className="builder-top">
          <div className="builder-brand">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#C9A24B"><path d="M12 21C6 16 2 12.5 2 8.6 2 5.8 4.2 4 6.6 4c2 0 3.6 1.1 4.4 2.7h2C13.8 5.1 15.4 4 17.4 4 19.8 4 22 5.8 22 8.6c0 3.9-4 7.4-10 12.4z" /></svg>
            Dəvətnamə
          </div>
          <button className="lang-btn" onClick={() => setLang(lang === 'az' ? 'en' : 'az')}>{t.langBtn}</button>
        </div>

        <div className="builder-hero">
          <div className="builder-seal">
            <svg viewBox="0 0 40 36" xmlns="http://www.w3.org/2000/svg"><path d="M20 33 C11 26 4.5 21 4.5 13.5 4.5 8.6 8.2 6 11.9 6 c3.4 0 6.2 1.9 8.1 4.6 C21.9 7.9 24.7 6 28.1 6 31.8 6 35.5 8.6 35.5 13.5 35.5 21 29 26 20 33 Z" fill="#C9A24B" /></svg>
          </div>
          <h1>{t.appTitle}</h1>
          <p>{t.appSub}</p>
        </div>

        <section className="bcard">
          <h2 className="bcard-title"><span className="n">1</span> {t.stepInfo}</h2>
          <div className="grid2">
            <div className="field">
              <label htmlFor="groom">{t.groom}</label>
              <input id="groom" type="text" value={groom} onChange={(e) => setGroom(e.target.value)} placeholder="İlkin" />
            </div>
            <div className="field">
              <label htmlFor="bride">{t.bride}</label>
              <input id="bride" type="text" value={bride} onChange={(e) => setBride(e.target.value)} placeholder="Anaxanım" />
            </div>
          </div>
          <div className="grid2">
            <div className="field">
              <label htmlFor="d">{t.date}</label>
              <input id="d" type="date" value={dateISO} onChange={(e) => setDateISO(e.target.value)} min="2024-01-01" />
            </div>
            <div className="field">
              <label htmlFor="tm">{t.time}</label>
              <input id="tm" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="vn">{t.venue}</label>
            <input id="vn" type="text" value={venueName} onChange={(e) => setVenueName(e.target.value)} placeholder={t.venuePh} />
          </div>

          <div className="field">
            <label>{t.location}</label>
            <div className="map-box">
              <div ref={mapEl} style={{ height: '100%', width: '100%' }} />
            </div>
            <input
              type="text" style={{ marginTop: 10 }}
              placeholder={t.searchPh}
              value={placeQuery}
              onChange={(e) => setPlaceQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); searchAddress(placeQuery); } }}
              onBlur={() => { if (placeQuery.trim()) searchAddress(placeQuery); }}
            />
            <p className="hint">{t.mapHint}</p>
          </div>

          <div className="field">
            <label htmlFor="ph">{t.photo}</label>
            <input id="ph" type="url" value={photoUrl} onChange={(e) => setPhotoUrl(e.target.value)} placeholder={t.photoPh} />
          </div>
          <div className="field">
            <label htmlFor="mu">{t.music}</label>
            <input id="mu" type="url" value={musicUrl} onChange={(e) => setMusicUrl(e.target.value)} placeholder={DEFAULT_MUSIC} />
          </div>
        </section>

        <section className="bcard">
          <h2 className="bcard-title"><span className="n">2</span> {t.designTitle}</h2>
          <p className="bcard-sub">{t.designHint}</p>
          <div className="picker-grid">
            {DESIGN_IDS.map((id) => (
              <button key={id} type="button" className={`pick ${design === id ? 'on' : ''}`} onClick={() => setDesign(id)}>
                <span className={`sw design-swatch-${id}`} />
                <span className="nm">{DESIGN_META[id][lang]}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="bcard">
          <h2 className="bcard-title"><span className="n">3</span> {t.openingTitle}</h2>
          <p className="bcard-sub">{t.openingHint}</p>
          <div className="picker-grid">
            {OPENING_IDS.map((id) => (
              <button key={id} type="button" className={`pick ${opening === id ? 'on' : ''}`} onClick={() => setOpening(id)}>
                <span className="open-ico">{OPENING_META[id].icon}</span>
                <span className="nm">{OPENING_META[id][lang]}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="bcard">
          <h2 className="bcard-title"><span className="n">4</span> {t.stepLink}</h2>
          <div className="field">
            <label htmlFor="sl">your-site.com/p/...</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ color: 'var(--ink-soft)', fontSize: '0.95rem' }}>/p/</span>
              <input
                id="sl" type="text" value={slugTouched ? slug : autoSlug}
                onChange={(e) => { setSlugTouched(true); setSlug(e.target.value); }}
                placeholder="ilkin-anaxanim"
              />
            </div>
            <p className="hint">{t.linkHint}</p>
          </div>
          {!created && (
            <button className="btn-gold" type="button" onClick={create}>{t.create}</button>
          )}
          {error && <p className="err">{error}</p>}
        </section>

        {created && (
          <section className="bcard" id="result-card">
            <h2 className="bcard-title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#C9A24B"><path d="M12 21C6 16 2 12.5 2 8.6 2 5.8 4.2 4 6.6 4c2 0 3.6 1.1 4.4 2.7h2C13.8 5.1 15.4 4 17.4 4 19.8 4 22 5.8 22 8.6c0 3.9-4 7.4-10 12.4z" /></svg>
              {t.yourLink}
            </h2>
            <div className="link-result">
              <input id="linkOut" readOnly value={created} onClick={(e) => (e.target as HTMLInputElement).select()} />
            </div>
            <div className="btn-row">
              <button className="btn-soft" type="button" onClick={copyLink}>{copied ? t.copied : t.copy}</button>
              <a
                className="btn-soft" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}
                href={`https://wa.me/?text=${encodeURIComponent(waText)}`} target="_blank" rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </div>
            <div className="btn-row">
              <a className="btn-soft" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }} href={created} target="_blank" rel="noopener noreferrer">{t.preview}</a>
              <button className="btn-soft" type="button" onClick={() => { setCreated(''); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>{t.again}</button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
