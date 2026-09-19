'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import 'leaflet/dist/leaflet.css';
import DesignPreview from '@/components/preview/DesignPreview';
import LivePreviewModal from '@/components/preview/LivePreviewModal';
import SiteFooter from '@/components/shared/SiteFooter';
import { GALLERY_DESIGNS, GALLERY_MAX_SLOTS, GALLERY_MAX_ITEM_KB, GALLERY_MAX_TOTAL_KB } from '@/lib/config';
import {
  MUSIC_PRESETS, MUSIC_BY_CODE, musicStorageValue,
  OPENING_IDS, DESIGN_IDS,
  WeddingData, OpeningId, DesignId,
  slugify, buildShareLink, parseGoogleMapsUrl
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

function BuilderPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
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
  const [searchFail, setSearchFail] = useState(false);
  const [musicUrl, setMusicUrl] = useState('');
  const [musicStart, setMusicStart] = useState(0);
  const [musicCheck, setMusicCheck] = useState<{ status: 'idle' | 'checking' | 'ok' | 'bad'; msg?: string }>({ status: 'idle' });
  const [previewPlaying, setPreviewPlaying] = useState<string | null>(null);
  const [blobOk, setBlobOk] = useState(false);
  const [audioUploading, setAudioUploading] = useState(false);
  const [previewDur, setPreviewDur] = useState(0);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);
  const [opening, setOpening] = useState<OpeningId>((searchParams.get('opening') as OpeningId) || 'envelope');
  const [design, setDesign] = useState<DesignId>((searchParams.get('design') as DesignId) || 'modern');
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
    next[slot] = dataUrl;
    const totalKb = next.reduce((s, x) => s + (x ? x.length * 0.75 / 1024 : 0), 0);
    if (totalKb > GALLERY_MAX_TOTAL_KB) {
      setGalleryErr(t.galleryTooBig);
      return;
    }
    setGallery(next);
  }

  function removeGalleryPhoto(slot: number) {
    const next = [...gallery];
    next[slot] = undefined as unknown as string;
    setGallery(next.filter((x) => x !== undefined));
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
      lastSearched.current = ''; // eyni sorğu ilə yenidən «Axtar» işləsin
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
    // 1) Bakı + Abşeron, 2) bütün Azərbaycan, 3) tapılmazsa pin toxunulmaz qalır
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

const OPENING_ICONS: Record<OpeningId, JSX.Element> = {
  envelope: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="6" width="18" height="13" rx="1.5" />
      <path d="M3.5 7 12 13.5 20.5 7" />
      <circle cx="12" cy="15.2" r="1.9" fill="currentColor" stroke="none" opacity="0.85" />
    </svg>
  ),
  curtain: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 5h18" />
      <path d="M5 5c0 6-1 10-2 14h6c-1-4-2-8-2-14" />
      <path d="M19 5c0 6 1 10 2 14h-6c1-4 2-8 2-14" />
      <path d="M12 5v14" strokeDasharray="2 2.4" />
    </svg>
  ),
  gift: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="10" width="16" height="10" rx="1.2" />
      <rect x="3" y="6.5" width="18" height="3.5" rx="1" />
      <path d="M12 6.5V20" />
      <path d="M12 6.5C9 6.5 7 5 8.5 3.5S12 5 12 6.5Zm0 0c3 0 5-1.5 3.5-3S12 5 12 6.5Z" />
    </svg>
  ),
  door: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 21V6.5L12 3l8 3.5V21" />
      <path d="M4 21h16" />
      <path d="M8 8.5v9" strokeDasharray="1.6 2.2" />
      <circle cx="14.6" cy="12.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
};

  function fmtMs(sec: number): string {
    const s = Math.max(0, Math.floor(sec));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  function playPreview(src: string) {
    if (previewAudioRef.current) {
      previewAudioRef.current.pause();
      previewAudioRef.current = null;
    }
    if (previewPlaying === src) { setPreviewPlaying(null); return; }
    const a = new Audio(src);
    a.volume = 0.7;
    a.onloadedmetadata = () => { setPreviewDur(Number.isFinite(a.duration) ? a.duration : 0); };
    if (musicStart > 0) a.currentTime = musicStart;
    a.play().catch(() => {});
    a.onended = () => setPreviewPlaying(null);
    previewAudioRef.current = a;
    setPreviewPlaying(src);
  }

  function usePresetCode(code: string) {
    const m = MUSIC_BY_CODE[code];
    if (!m) return;
    setMusicUrl(m.src);
    setMusicCheck({ status: 'idle' });
    const probe = new Audio();
    probe.preload = 'metadata';
    probe.src = m.src;
    probe.onloadedmetadata = () => { setPreviewDur(Number.isFinite(probe.duration) ? probe.duration : 0); };
  }

  async function checkMusicUrl() {
    const u = musicUrl.trim();
    if (!u) return;
    setMusicCheck({ status: 'checking' });
    try {
      const res = await fetch(`/api/check-audio?url=${encodeURIComponent(u)}`);
      const j = await res.json();
      setMusicCheck(j.ok ? { status: 'ok' } : { status: 'bad', msg: j.reason });
    } catch {
      setMusicCheck({ status: 'bad', msg: 'şəbəkə xətası' });
    }
  }

  async function uploadAudio(file: File) {
    if (file.size > 4_500_000) { setError(t.musicTooBig); return; }
    setAudioUploading(true);
    setError('');
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload-audio', { method: 'POST', body: fd });
      const j = await res.json();
      if (j.ok && j.pathname) {
        setMusicUrl(`blob:${j.pathname}`);
        setMusicCheck({ status: 'idle' });
        const probe = new Audio(j.url);
        probe.preload = 'metadata';
        probe.onloadedmetadata = () => { setPreviewDur(Number.isFinite(probe.duration) ? probe.duration : 0); };
      } else if (j.reason === 'boyuk') {
        setError(t.musicTooBig);
      } else {
        setError(t.musicUploadFail);
      }
    } catch {
      setError(t.musicUploadFail);
    } finally {
      setAudioUploading(false);
    }
  }

  useEffect(() => {
    fetch('/api/upload-audio')
      .then((r) => r.json())
      .then((j) => setBlobOk(Boolean(j.configured)))
      .catch(() => setBlobOk(false));
  }, []);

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

  async function create() {
    if (!groom.trim() || !bride.trim()) return setError(t.errNames);
    if (!dateISO) return setError(t.errDate);
    if (!venueName.trim()) return setError(t.errVenue);
    if (!finalSlug) return setError(t.errSlug);
    if (creating) return;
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
      // fall through to hash link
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
    <div className="builder">
      <div className="builder-inner">
        <div className="builder-top">
          <button className="back-link" onClick={() => router.push('/')}>← {t.galleryTitle}</button>
          <button className="lang-btn" onClick={() => setLang(lang === 'az' ? 'en' : 'az')}>{t.langBtn}</button>
        </div>

        <div className="builder-hero">
          <div className="builder-seal">
            <svg viewBox="0 0 40 36" xmlns="http://www.w3.org/2000/svg"><path d="M20 33 C11 26 4.5 21 4.5 13.5 4.5 8.6 8.2 6 11.9 6 c3.4 0 6.2 1.9 8.1 4.6 C21.9 7.9 24.7 6 28.1 6 31.8 6 35.5 8.6 35.5 13.5 35.5 21 29 26 20 33 Z" fill="#C9A24B" /></svg>
          </div>
          <h1>{t.createTitle}</h1>
        </div>

        <aside className="builder-preview-col" aria-label="preview">
          <div className="locked-info-inline">
            <span className="locked-name">{t[`design_${design}` as keyof typeof t] as string}</span>
            <span className="locked-lock">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#C9A24B" strokeWidth="2"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
              {t.designLocked}
            </span>
          </div>
          <DesignPreview
            design={design}
            live={{
              groom: groom.trim(), bride: bride.trim(),
              dateISO, time,
              venueName: venueName.trim(),
              lat, lng, placeQuery: placeQuery.trim(),
              musicUrl: musicUrl.trim(),
              musicStart: musicStart > 0 ? musicStart : undefined,
              gallery: GALLERY_DESIGNS.includes(design) ? gallery : undefined
            }}
          />
        </aside>
        <div className="builder-form">

        <section className="bcard">
          <h2 className="bcard-title"><span className="n">1</span> {t.stepInfo}</h2>
          <div className="grid2">
            <div className="field">
              <label htmlFor="groom">{t.groom}</label>
              <input id="groom" type="text" value={groom} onChange={(e) => setGroom(e.target.value)} placeholder={t.groomPh} />
            </div>
            <div className="field">
              <label htmlFor="bride">{t.bride}</label>
              <input id="bride" type="text" value={bride} onChange={(e) => setBride(e.target.value)} placeholder={t.bridePh} />
            </div>
          </div>
          <div className="grid2 grid2-dt">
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
            <div className="map-search-row">
              <input
                type="text"
                placeholder={t.searchPh}
                value={placeQuery}
                onChange={(e) => { setPlaceQuery(e.target.value); setSearchFail(false); }}
                onPaste={(e) => {
                  const text = e.clipboardData.getData('text').trim();
                  if (!text) return;
                  const auto = /^https?:\/\//i.test(text)
                    || /goo\.gl|maps\.app|google\.[a-z.]+\/maps|waze\.com/i.test(text)
                    || /-?\d{1,3}\.\d+,\s*-?\d{1,3}\.\d+/.test(text);
                  if (auto) setTimeout(() => searchAddress(text), 0);
                }}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); searchAddress(placeQuery); } }}
              />
              <button type="button" className="btn-mini map-search-btn" onClick={() => searchAddress(placeQuery)}>{t.searchBtn}</button>
            </div>
            {searchFail && <p className="hint search-fail">{t.searchNotFound}</p>}
            <p className="hint">{t.mapHint}</p>
          </div>

          <div className="field">
            <label htmlFor="mu">{t.music}</label>
            <div className="music-presets">
              {MUSIC_PRESETS.map((m) => (
                <button
                  key={m.code}
                  type="button"
                  className={`music-chip${musicUrl === m.src ? ' active' : ''}${previewPlaying === m.src ? ' playing' : ''}`}
                  onClick={() => { usePresetCode(m.code); playPreview(m.src); }}
                >
                  <span className="mc-play">{previewPlaying === m.src ? '❚❚' : '▶'}</span>
                  <span className="mc-name">{m.title}</span>
                  <span className="mc-artist">{m.artist}</span>
                </button>
              ))}
            </div>
            <p className="hint">{t.musicHint}</p>
            {musicUrl && (
              <div className="music-start-row">
                <div className="ms-head">
                  <span>{t.musicStartLabel}</span>
                  <b>{fmtMs(musicStart)}</b>
                </div>
                <input
                  type="range"
                  min={0}
                  max={previewDur > 0 ? Math.max(10, Math.floor(previewDur) - 10) : 300}
                  step={5}
                  value={Math.min(musicStart, previewDur > 0 ? Math.floor(previewDur) - 10 : 300)}
                  onChange={(e) => setMusicStart(Number(e.target.value))}
                />
                <p className="hint">{t.musicStartHint}</p>
              </div>
            )}
            <div className="field music-url-row">
              <label htmlFor="mu">{t.musicUrlLabel}</label>
              <input id="mu" type="url" value={musicUrl} onChange={(e) => { setMusicUrl(e.target.value); setMusicCheck({ status: 'idle' }); setPreviewDur(0); }} placeholder={t.musicUrlPlaceholder} />
              <div className="music-actions">
                <button type="button" className="btn-mini" onClick={checkMusicUrl} disabled={!musicUrl.trim() || musicCheck.status === 'checking'}>
                  {musicCheck.status === 'checking' ? t.musicChecking : t.musicCheckBtn}
                </button>
                <button type="button" className="btn-mini" onClick={() => playPreview(musicUrl.trim())} disabled={!musicUrl.trim()}>
                  {previewPlaying === musicUrl.trim() ? t.musicStopBtn : t.musicListenBtn}
                </button>
                {blobOk && (
                  <label className="btn-mini btn-upload">
                    {audioUploading ? t.musicUploading : t.musicUploadBtn}
                    <input
                      type="file"
                      accept="audio/*"
                      disabled={audioUploading}
                      style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }}
                      onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadAudio(f); e.target.value = ''; }}
                    />
                  </label>
                )}
              </div>
              {musicCheck.status === 'ok' && <p className="music-status ok">✓ {t.musicOk}</p>}
              {musicCheck.status === 'bad' && <p className="music-status bad">✗ {t.musicBad}{musicCheck.msg ? ` — ${musicCheck.msg}` : ''}</p>}
              {!blobOk && <p className="hint">{t.musicBlobHint}</p>}
            </div>
          </div>
        </section>

        <section className="bcard">
          <h2 className="bcard-title"><span className="n">2</span> {t.openingTitleLabel}</h2>
          <div className="opening-grid">
            {OPENING_IDS.map((id) => (
              <button
                key={id}
                type="button"
                className={`opening-card ${opening === id ? 'on' : ''}`}
                onClick={() => setOpening(id)}
              >
                <span className="opening-ico" aria-hidden="true">{OPENING_ICONS[id]}</span>
                <span className="opening-card-name">{t[`opening_${id}` as keyof typeof t] as string}</span>
                <span className="opening-card-desc">{t[`openingDesc_${id}` as keyof typeof t] as string}</span>
              </button>
            ))}
          </div>
          <button className="tcard-btn ghost opening-test" type="button" onClick={() => setTestOpen(true)}>
            {t.catalogLive}
          </button>
        </section>

        {GALLERY_DESIGNS.includes(design) && (
          <section className="bcard">
            <h2 className="bcard-title"><span className="n">3</span> {t.galleryUpload}</h2>
            <p className="gallery-hint">{t.galleryHint}</p>
            <div className="gallery-slots">
              {Array.from({ length: GALLERY_MAX_SLOTS }).map((_, i) => (
                <label key={i} className={`gallery-slot ${gallery[i] ? 'filled' : ''}`} style={gallery[i] ? { backgroundImage: `url(${gallery[i]})` } : undefined}>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) addGalleryPhoto(i, f);
                      e.target.value = '';
                    }}
                  />
                  {!gallery[i] && <span>+</span>}
                  {gallery[i] && (
                    <button
                      type="button"
                      className="gallery-slot-x"
                      aria-label="remove"
                      onClick={(ev) => { ev.preventDefault(); removeGalleryPhoto(i); }}
                    >
                      ×
                    </button>
                  )}
                </label>
              ))}
            </div>
            {galleryErr && <p className="gallery-err">{galleryErr}</p>}
          </section>
        )}

        <section className="bcard">
          <h2 className="bcard-title"><span className="n">4</span> {t.stepLink}</h2>
          <div className="field">
            <label htmlFor="sl">your-site.com/p/...</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ color: 'var(--ink-soft)', fontSize: '0.95rem' }}>/p/</span>
              <input
                id="sl" type="text" value={slugTouched ? slug : autoSlug}
                onChange={(e) => { setSlugTouched(true); setSlug(e.target.value); }}
                placeholder="bey-gelin"
              />
            </div>
            <p className="hint">{t.linkHint}</p>
          </div>
          {!created && (
            <button className="btn-gold" type="button" onClick={create} disabled={creating}>{creating ? '…' : t.create}</button>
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

        {testOpen && (
          <LivePreviewModal
            design={design}
            opening={opening}
            withOpening
            lang={lang}
            lat={lat}
            lng={lng}
            live={{
              groom: groom.trim(), bride: bride.trim(),
              dateISO, time,
              venueName: venueName.trim() || undefined,
              musicUrl: musicUrl.trim(),
              musicStart: musicStart > 0 ? musicStart : undefined,
              gallery: GALLERY_DESIGNS.includes(design) ? gallery : undefined
            }}
            onClose={() => setTestOpen(false)}
            onSelect={() => setTestOpen(false)}
          />
        )}
        <SiteFooter lang={lang} />
        <button className="builder-eye" type="button" aria-label={t.previewShow} onClick={() => setTestOpen(true)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>
        </button>
      </div>
    </div>
  );
}

export default function CreatePage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: '#0D0A0B' }} />}>
      <BuilderPage />
    </Suspense>
  );
}
