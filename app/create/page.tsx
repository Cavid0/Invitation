'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import 'leaflet/dist/leaflet.css';
import DesignPreview from '@/components/preview/DesignPreview';
import LivePreviewModal from '@/components/preview/LivePreviewModal';
import SiteFooter from '@/components/shared/SiteFooter';
import { GALLERY_DESIGNS, GALLERY_MAX_SLOTS, GALLERY_MAX_ITEM_KB, GALLERY_MAX_TOTAL_KB } from '@/lib/config';
import {
  MUSIC_PRESETS, musicStorageValue,
  OPENING_IDS, DESIGN_IDS,
  WeddingData, OpeningId, Lang,
  slugify, buildShareLink, parseGoogleMapsUrl
} from '@/lib/config';
import { DESIGN_NAMES, openingTone } from '@/lib/designs';
import { tr } from '@/lib/i18n';
import OpeningScene from '@/components/openings/OpeningScene';
import '@/components/openings/openings.css';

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

function BuilderPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [lang, setLang] = useState<Lang>('az');
  const t = useMemo(() => tr(lang), [lang]);

  const [groom, setGroom] = useState('');
  const [bride, setBride] = useState('');
  const [dateISO, setDateISO] = useState('');
  const [time, setTime] = useState('18:00');
  const [venueName, setVenueName] = useState('');
  const [lat, setLat] = useState(40.409264);
  const [lng, setLng] = useState(49.867092);
  const [placeQuery, setPlaceQuery] = useState('');
  const [searchFail, setSearchFail] = useState(false);
  const [musicUrl, setMusicUrl] = useState('');
  const [musicStart, setMusicStart] = useState(0);
  const [previewPlaying, setPreviewPlaying] = useState<string | null>(null);
  const [previewDur, setPreviewDur] = useState(0);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);
  const [opening, setOpening] = useState<OpeningId>(() => OPENING_IDS.find((id) => id === searchParams.get('opening')) ?? 'envelope');
  const design = DESIGN_IDS.find((id) => id === searchParams.get('design')) ?? 'modern';
  const [gallery, setGallery] = useState<string[]>([]);
  const [galleryErr, setGalleryErr] = useState('');

  async function addGalleryPhoto(slot: number, file: File) {
    setGalleryErr('');
    const img = new Image();
    const url = URL.createObjectURL(file);
    await new Promise<void>((res, rej) => { img.onload = () => res(); img.onerror = () => rej(); img.src = url; });
    const maxSide = 1000;
    const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
    const w = Math.round(img.width * scale), h = Math.round(img.height * scale);
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    canvas.getContext('2d')?.drawImage(img, 0, 0, w, h);
    URL.revokeObjectURL(url);
    let q = 0.72, dataUrl = canvas.toDataURL('image/jpeg', q);
    while (dataUrl.length * 0.75 / 1024 > GALLERY_MAX_ITEM_KB && q > 0.4) {
      q -= 0.1;
      dataUrl = canvas.toDataURL('image/jpeg', q);
    }
    const next = [...gallery];
    next[Math.min(slot, next.length)] = dataUrl;
    const totalKb = next.reduce((s, x) => s + (x ? x.length * 0.75 / 1024 : 0), 0);
    if (totalKb > GALLERY_MAX_TOTAL_KB) {
      setGalleryErr(t.galleryTooBig);
      return;
    }
    setGallery(next);
  }

  function removeGalleryPhoto(slot: number) {
    setGallery(gallery.filter((_, i) => i !== slot));
  }
  const [slug, setSlug] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [error, setError] = useState('');
  const [created, setCreated] = useState('');
  const [creating, setCreating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [testOpen, setTestOpen] = useState(false);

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
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Esri, Maxar, Earthstar Geographics, and the GIS User Community', maxZoom: 19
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

  }, []);

  function reverseGeo(la: number, ln: number) {
    fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${la}&lon=${ln}&accept-language=az`)
      .then((r) => r.json())
      .then((j) => {
        const name = j?.display_name?.split(',').slice(0, 2).join(', ') || `${la.toFixed(5)}, ${ln.toFixed(5)}`;
        lastSearched.current = name;
        setPlaceQuery(name);
      })
      .catch(() => setPlaceQuery(`${la.toFixed(5)}, ${ln.toFixed(5)}`));
  }

  const lastSearched = useRef('');

  function searchAddress(q: string) {
    if (!q.trim() || q === lastSearched.current) return;
    lastSearched.current = q;
    const fail = () => {
      lastSearched.current = '';
      setSearchFail(true);
    };
    const isLink = /^https?:\/\//i.test(q) || /goo\.gl|maps\.app\.goo\.gl|google\.[a-z.]+\/maps|waze\.com/i.test(q);
    if (isLink) {
      fetch(`/api/resolve-map?url=${encodeURIComponent(q)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => {
          if (!j || typeof j.lat !== 'number') { fail(); return; }
          const pla = j.lat, pln = j.lng;
          setSearchFail(false);
          setLat(pla); setLng(pln);
          markerRef.current?.setLatLng([pla, pln]);
          mapRef.current?.setView([pla, pln], 16);
          const name = (j.name || '').trim();
          const display = name || pla.toFixed(4) + ', ' + pln.toFixed(4);
          lastSearched.current = display;
          setPlaceQuery(display);
          if (name && !venueName.trim()) setVenueName(name);
        })
        .catch(fail);
      return;
    }
    const pasted = parseGoogleMapsUrl(q);
    if (pasted) {
      const { lat: pla, lng: pln } = pasted;
      setLat(pla); setLng(pln);
      markerRef.current?.setLatLng([pla, pln]);
      mapRef.current?.setView([pla, pln], 16);
      fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&accept-language=az&lat=${pla}&lon=${pln}`)
        .then((r) => r.json())
        .then((j) => {
          if (j && j.display_name) {
            const name = j.display_name.split(',').slice(0, 3).join(', ');
            lastSearched.current = name;
            setPlaceQuery(name);
          }
        })
        .catch(() => {});
      return;
    }

    const bakuBox = '&viewbox=49.55,40.62,50.32,40.20&bounded=1';
    const azOnly = '&countrycodes=az';
    const apply = (arr: Array<{ lat: string; lon: string; display_name: string }>) => {
      if (arr && arr[0]) {
        const la = parseFloat(arr[0].lat), ln = parseFloat(arr[0].lon);
        const name = arr[0].display_name.split(',').slice(0, 3).join(', ');
        lastSearched.current = name;
        setSearchFail(false);
        setLat(la); setLng(ln); setPlaceQuery(name);
        markerRef.current?.setLatLng([la, ln]);
        mapRef.current?.setView([la, ln], 15);
        return true;
      }
      return false;
    };
    const eq = encodeURIComponent(q);
    fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1${bakuBox}&q=${eq}`)
      .then((r) => r.json())
      .then(async (arr) => {
        if (apply(arr)) return;
        const r2 = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1${azOnly}&q=${eq}`);
        if (apply(await r2.json())) return;
        fail();
      })
      .catch(fail);
  }

  const autoSlug = useMemo(
    () => slugify([groom, bride].filter(Boolean).join('-') || 'devetname'),
    [groom, bride]
  );
  const finalSlug = slugTouched ? slugify(slug) : autoSlug;

  function fmtMs(sec: number): string {
    const s = Math.max(0, Math.floor(sec));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  function stopPreview() {
    previewAudioRef.current?.pause();
    previewAudioRef.current = null;
    setPreviewPlaying(null);
  }

  function chooseSong(src: string) {
    const wasPlaying = previewPlaying === src;
    stopPreview();
    if (musicUrl !== src) setMusicStart(0);
    setMusicUrl(src);
    if (wasPlaying) return;
    const audio = new Audio(src);
    audio.volume = 0.7;
    audio.onloadedmetadata = () => setPreviewDur(Number.isFinite(audio.duration) ? audio.duration : 0);
    audio.onended = () => setPreviewPlaying(null);
    if (musicUrl === src && musicStart > 0) audio.currentTime = musicStart;
    audio.play().catch(() => setPreviewPlaying(null));
    previewAudioRef.current = audio;
    setPreviewPlaying(src);
  }

  useEffect(() => () => previewAudioRef.current?.pause(), []);

  const live: Partial<WeddingData> = {
    groom: groom.trim(),
    bride: bride.trim(),
    dateISO,
    time,
    venueName: venueName.trim(),
    lat,
    lng,
    placeQuery: placeQuery.trim(),
    gallery: GALLERY_DESIGNS.includes(design) ? gallery : undefined
  };

  const maxStart = previewDur > 0 ? Math.max(10, Math.floor(previewDur) - 10) : 300;

  const data: WeddingData = {
    groom: groom.trim(), bride: bride.trim(),
    dateISO, time,
    venueName: venueName.trim(),
    lat, lng, placeQuery: placeQuery.trim(),
    musicUrl: musicStorageValue(musicUrl.trim()),
    musicStart: musicStart > 0 ? musicStart : undefined,
    opening, design, lang,
    ...(GALLERY_DESIGNS.includes(design) && gallery.length ? { gallery } : {})
  };

  function fail(message: string, field: string) {
    setError(message);
    document.getElementById(field)?.focus();
  }

  async function create() {
    if (!groom.trim() || !bride.trim()) return fail(t.errNames, groom.trim() ? 'bride' : 'groom');
    if (!dateISO) return fail(t.errDate, 'date');
    if (!venueName.trim()) return fail(t.errVenue, 'venue');
    if (!finalSlug) return fail(t.errSlug, 'slug');
    if (creating) return;
    stopPreview();
    setError('');
    setCreating(true);
    let link = '';
    try {
      const res = await fetch('/api/invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug: finalSlug, data })
      });
      const j = await res.json();
      if (j?.ok && j.slug) link = `${window.location.origin}/p/${j.slug}`;
    } catch {
      link = '';
    }
    if (!link) link = buildShareLink(window.location.origin, finalSlug, data);
    setCreated(link);
    setCreating(false);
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
    <div className="site">
      <header className="top wrap">
        <button className="text-btn" type="button" onClick={() => router.push('/')}>← {t.back}</button>
        <button className="text-btn" type="button" onClick={() => setLang(lang === 'az' ? 'en' : 'az')}>{t.langBtn}</button>
      </header>

      <main className="wrap build">
        <aside className="side" aria-label={t.preview}>
          <DesignPreview design={design} lang={lang} live={live} />
          <div className="item-row">
            <strong>{DESIGN_NAMES[design]}</strong>
            <button className="btn small" type="button" onClick={() => router.push('/#designs')}>{t.change}</button>
          </div>
        </aside>

        <form className="form" noValidate onSubmit={(e) => { e.preventDefault(); create(); }}>
          <h1>{t.createTitle}</h1>

          <section>
            <h2>{t.couple}</h2>
            <div className="two">
              <label>{t.groom}
                <input id="groom" type="text" autoComplete="off" value={groom} onChange={(e) => setGroom(e.target.value)} />
              </label>
              <label>{t.bride}
                <input id="bride" type="text" autoComplete="off" value={bride} onChange={(e) => setBride(e.target.value)} />
              </label>
            </div>
          </section>

          <section>
            <h2>{t.dateVenue}</h2>
            <div className="two">
              <label>{t.date}
                <input id="date" type="date" value={dateISO} onChange={(e) => setDateISO(e.target.value)} />
              </label>
              <label>{t.time}
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
              </label>
            </div>
            <label>{t.venue}
              <input id="venue" type="text" value={venueName} onChange={(e) => setVenueName(e.target.value)} placeholder={t.venuePh} />
            </label>
            <label htmlFor="address">{t.address}</label>
            <div className="join">
              <input
                id="address"
                type="text"
                placeholder={t.searchPh}
                value={placeQuery}
                onChange={(e) => { setPlaceQuery(e.target.value); setSearchFail(false); }}
                onPaste={(e) => {
                  const text = e.clipboardData.getData('text').trim();
                  const auto = /^https?:\/\//i.test(text)
                    || /goo\.gl|maps\.app|google\.[a-z.]+\/maps|waze\.com/i.test(text)
                    || /-?\d{1,3}\.\d+,\s*-?\d{1,3}\.\d+/.test(text);
                  if (auto) setTimeout(() => searchAddress(text), 0);
                }}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); searchAddress(placeQuery); } }}
              />
              <button type="button" className="btn quiet" onClick={() => searchAddress(placeQuery)}>{t.searchBtn}</button>
            </div>
            {searchFail && <p className="err" role="alert">{t.searchNotFound}</p>}
            <div className="map-box"><div ref={mapEl} /></div>
            <p className="note">{t.addressHint}</p>
          </section>

          <section>
            <h2>{t.music}</h2>
            <div className="songs">
              {MUSIC_PRESETS.map((m) => (
                <button key={m.code} type="button" className={musicUrl === m.src ? 'on' : ''} aria-pressed={musicUrl === m.src} onClick={() => chooseSong(m.src)}>
                  <i aria-hidden="true" />
                  <span>{m.title}<small>{m.artist}</small></span>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d={previewPlaying === m.src ? 'M4 3h3v10H4zM9 3h3v10H9z' : 'M4 2.5v11l9-5.5z'} fill="currentColor" />
                  </svg>
                </button>
              ))}
            </div>
            {musicUrl && (
              <label className="start">
                <span>{t.musicStartLabel} <b>{fmtMs(musicStart)}</b></span>
                <input type="range" min={0} max={maxStart} step={5} value={Math.min(musicStart, maxStart)} onChange={(e) => setMusicStart(Number(e.target.value))} />
                <small>{t.musicStartHint}</small>
              </label>
            )}
          </section>

          <section>
            <h2>{t.openingTitleLabel}</h2>
            <p className="note">{t.openingHint}</p>
            <div className="opens">
              {OPENING_IDS.map((id) => (
                <button key={id} type="button" className={opening === id ? 'on' : ''} aria-pressed={opening === id} onClick={() => setOpening(id)}>
                  <span className="mini" aria-hidden="true">
                    <span className="stage" data-tone={openingTone(design)}>
                      <OpeningScene opening={id} tone={openingTone(design)} groom={groom} bride={bride} subtitle="" />
                    </span>
                  </span>
                  {t[`opening_${id}`]}
                </button>
              ))}
            </div>
            <button className="btn quiet" type="button" onClick={() => setTestOpen(true)}>{t.tryOpening}</button>
          </section>

          {GALLERY_DESIGNS.includes(design) && (
            <section>
              <h2>{t.galleryUpload}</h2>
              <p className="note">{t.galleryHint}</p>
              <div className="slots">
                {Array.from({ length: GALLERY_MAX_SLOTS }, (_, i) => (
                  <label key={i} className="slot" style={gallery[i] ? { backgroundImage: `url(${gallery[i]})` } : undefined}>
                    <input
                      type="file"
                      accept="image/*"
                      aria-label={`${t.galleryUpload} ${i + 1}`}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) addGalleryPhoto(i, file);
                        e.target.value = '';
                      }}
                    />
                    {gallery[i]
                      ? <button type="button" aria-label={t.remove} onClick={(e) => { e.preventDefault(); removeGalleryPhoto(i); }}>×</button>
                      : <span aria-hidden="true">+</span>}
                  </label>
                ))}
              </div>
              {galleryErr && <p className="err" role="alert">{galleryErr}</p>}
            </section>
          )}

          <section>
            <h2>{t.stepLink}</h2>
            <label htmlFor="slug">{t.linkHint}</label>
            <div className="slug">
              <span>/p/</span>
              <input id="slug" type="text" autoCapitalize="none" value={slugTouched ? slug : autoSlug} onChange={(e) => { setSlugTouched(true); setSlug(e.target.value); }} />
            </div>
            {!created && <button className="btn wide" type="submit" disabled={creating}>{creating ? '…' : t.create}</button>}
            {error && <p className="err" role="alert">{error}</p>}
          </section>

          {created && (
            <section id="result-card">
              <h2>{t.yourLink}</h2>
              <input id="linkOut" aria-label={t.yourLink} readOnly value={created} onClick={(e) => e.currentTarget.select()} />
              <div className="two result">
                <button className="btn" type="button" onClick={copyLink}>{copied ? t.copied : t.copy}</button>
                <a className="btn quiet" href={`https://wa.me/?text=${encodeURIComponent(waText)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                <a className="btn quiet" href={created} target="_blank" rel="noopener noreferrer">{t.preview}</a>
                <button className="btn quiet" type="button" onClick={() => { setCreated(''); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>{t.again}</button>
              </div>
            </section>
          )}
        </form>
      </main>

      <SiteFooter lang={lang} />

      <div className="bar">
        <button className="btn quiet" type="button" onClick={() => setTestOpen(true)}>{t.preview}</button>
        <button className="btn" type="button" onClick={create} disabled={creating}>{creating ? '…' : t.createShort}</button>
        {error && <p className="err" aria-hidden="true">{error}</p>}
      </div>

      {testOpen && (
        <LivePreviewModal
          design={design}
          opening={opening}
          lang={lang}
          live={live}
          onOpening={setOpening}
          onClose={() => setTestOpen(false)}
          onSelect={() => setTestOpen(false)}
        />
      )}
    </div>
  );
}

export default function CreatePage() {
  return (
    <Suspense>
      <BuilderPage />
    </Suspense>
  );
}
