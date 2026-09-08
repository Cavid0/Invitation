'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { WeddingData, DEFAULT_MUSIC, DEFAULT_PHOTO, formatEventDate } from '@/lib/config';
import { tr } from '@/lib/i18n';

function Hearts() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = cv.getContext('2d')!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0;
    const hearts: Array<{ x: number; y: number; s: number; v: number; d: number; a: number; p: number }> = [];

    function size() {
      if (!cv) return;
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function make(y?: number) {
      return {
        x: Math.random() * w,
        y: y !== undefined ? y : h + 20,
        s: Math.random() * 9 + 4,
        v: Math.random() * 0.32 + 0.12,
        d: (Math.random() - 0.5) * 0.35,
        a: Math.random() * 0.13 + 0.05,
        p: Math.random() * Math.PI * 2
      };
    }
    function drawHeart(x: number, y: number, s: number, rot: number, a: number) {
      ctx.save();
      ctx.globalAlpha = a;
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.scale(s / 10, s / 10);
      ctx.beginPath();
      ctx.moveTo(0, 3);
      ctx.bezierCurveTo(-5.2, -2.8, -10, 1, 0, 9.5);
      ctx.bezierCurveTo(10, 1, 5.2, -2.8, 0, 3);
      ctx.fill();
      ctx.restore();
    }
    function loop() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--gold') || '#B9964F';
      for (let i = 0; i < hearts.length; i++) {
        const p = hearts[i];
        p.y -= p.v;
        p.p += 0.011;
        p.x += p.d + Math.sin(p.p) * 0.22;
        if (p.y < -24) hearts[i] = make();
        drawHeart(p.x, p.y, p.s, Math.sin(p.p) * 0.22, p.a);
      }
      raf = requestAnimationFrame(loop);
    }
    size();
    for (let i = 0; i < 12; i++) hearts.push(make(Math.random() * h));
    window.addEventListener('resize', size);
    const onVis = () => {
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
      else if (!raf) loop();
    };
    document.addEventListener('visibilitychange', onVis);
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} className="leaf-bg" aria-hidden="true" />;
}

function Countdown({ dateISO, time, lang }: { dateISO: string; time: string; lang: 'az' | 'en' }) {
  const t = tr(lang);
  const target = useMemo(() => new Date(`${dateISO}T${time || '18:00'}:00`).getTime(), [dateISO, time]);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const iv = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(iv);
  }, []);

  const diff = Math.max(0, target - now);
  const s = Math.floor(diff / 1000);
  const pad = (n: number) => (n < 10 ? '0' : '') + n;
  const cells = [
    { v: String(Math.floor(s / 86400)), l: t.days },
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

function FrameWreath({ tone }: { tone: string }) {
  const gold = tone;
  const leaf = 'currentColor';
  return (
    <svg className="frame-ring-svg" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#8FA37F' }}>
      <defs>
        <g id="wb">
          <path d="M0 0 Q26 -7 52 -2" stroke={leaf} strokeWidth="1.4" fill="none" />
          <ellipse cx="14" cy="-4.4" rx="7.5" ry="3.4" transform="rotate(-18 14 -4.4)" fill={leaf} />
          <ellipse cx="30" cy="-5.4" rx="7.5" ry="3.4" transform="rotate(-6 30 -5.4)" fill={leaf} opacity="0.85" />
          <ellipse cx="45" cy="-3.4" rx="7" ry="3.2" transform="rotate(6 45 -3.4)" fill={leaf} opacity="0.92" />
          <circle cx="54" cy="-2.4" r="2" fill={gold} />
        </g>
        <g id="gf">
          <circle r="2.6" fill={gold} opacity="0.8" />
          <circle cx="0" cy="-5" r="2.4" fill={gold} />
          <circle cx="4.6" cy="2" r="2.4" fill={gold} />
          <circle cx="-4.6" cy="2" r="2.4" fill={gold} />
          <circle cx="2.6" cy="4.6" r="2.2" fill={gold} opacity="0.8" />
          <circle cx="-2.6" cy="4.6" r="2.2" fill={gold} opacity="0.8" />
        </g>
      </defs>
      <g transform="translate(120 128)">
        {[150, 163, 177, 191, 204].map((a) => (
          <g key={a} transform={`rotate(${a})`}><use href="#wb" /></g>
        ))}
        {[330, 317, 303, 289, 276].map((a) => (
          <g key={a} transform={`rotate(${a})`}><g transform="scale(-1 1)"><use href="#wb" /></g></g>
        ))}
        <use href="#gf" transform="translate(-92 46)" />
        <use href="#gf" transform="translate(92 46) scale(0.85)" />
        <use href="#gf" transform="translate(-70 74) scale(0.7)" />
        <use href="#gf" transform="translate(66 78) scale(0.62)" />
      </g>
    </svg>
  );
}

function FrameLaurel({ tone }: { tone: string }) {
  return (
    <svg className="frame-laurel" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g stroke={tone} strokeWidth="1.6" fill="none" opacity="0.9">
        <path d="M120 20 C150 40 175 78 180 128" />
        <path d="M120 20 C90 40 65 78 60 128" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <ellipse cx={120 + 34 + i * 9} cy={44 + i * 18} rx="4.5" ry="11" transform={`rotate(${55 + i * 7} ${154 + i * 9} ${44 + i * 18})`} fill={tone} opacity="0.75" stroke="none" />
            <ellipse cx={120 - 34 - i * 9} cy={44 + i * 18} rx="4.5" ry="11" transform={`rotate(${-55 - i * 7} ${86 - i * 9} ${44 + i * 18})`} fill={tone} opacity="0.75" stroke="none" />
          </g>
        ))}
        <circle cx="120" cy="222" r="3" fill={tone} stroke="none" />
        <path d="M104 214 Q120 224 136 214" stroke={tone} />
      </g>
    </svg>
  );
}

function PhotoFrame({ photoUrl, design, names }: { photoUrl: string; design: string; names: string }) {
  const [src, setSrc] = useState(photoUrl || DEFAULT_PHOTO);
  useEffect(() => setSrc(photoUrl || DEFAULT_PHOTO), [photoUrl]);

  return (
    <section className="photo-wrap reveal" aria-label={names}>
      {design === 'classic' && <FrameWreath tone="#C9A24B" />}
      {design === 'botanical' && <FrameWreath tone="#7C8B6F" />}
      {design === 'burgundy' && <FrameLaurel tone="#C9A24B" />}
      {design === 'night' && (
        <div className="frame-lines">
          <span style={{ position: 'absolute', top: '-7px', left: '50%', transform: 'translate(-50%,-50%)', width: 8, height: 8, borderRadius: '50%', background: 'var(--gold)' }} />
        </div>
      )}
      {design === 'beige' && (
        <svg className="frame-arch" viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 236 V96 A70 70 0 0 1 170 96 V236" stroke="#8C7B62" strokeWidth="1.4" fill="none" />
          <path d="M38 236 V98 A62 62 0 0 1 162 98 V236" stroke="#8C7B62" strokeWidth="0.8" fill="none" opacity="0.6" />
        </svg>
      )}
      <div className="photo-frame">
        <img src={src} alt={names} loading="lazy" />
      </div>
    </section>
  );
}

function Ornament() {
  return (
    <div className="ornament" aria-hidden="true">
      <svg viewBox="0 0 240 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 13 H88" stroke="var(--gold)" strokeWidth="1" />
        <path d="M152 13 H236" stroke="var(--gold)" strokeWidth="1" />
        <path d="M120 5.5 C117 3.5 113.5 5 113.5 7.6 C113.5 10 117.5 12.6 120 14 C122.5 12.6 126.5 10 126.5 7.6 C126.5 5 123 3.5 120 5.5 Z" fill="var(--gold)" />
        <circle cx="104" cy="13" r="1.8" fill="var(--gold)" />
        <circle cx="136" cy="13" r="1.8" fill="var(--gold)" />
        <path d="M96 13 c3 -4 6 -4 8 0" stroke="var(--gold)" strokeWidth="0.9" />
        <path d="M144 13 c3 -4 6 -4 8 0" stroke="var(--gold)" strokeWidth="0.9" />
      </svg>
    </div>
  );
}

function MusicToggle({ musicUrl, lang }: { musicUrl: string; lang: 'az' | 'en' }) {
  const t = tr(lang);
  const btnRef = useRef<HTMLButtonElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const stateRef = useRef({ unlocked: false, want: false });

  useEffect(() => {
    const audio = new Audio(musicUrl || DEFAULT_MUSIC);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    audioRef.current = audio;
    return () => { audio.pause(); audioRef.current = null; };
  }, [musicUrl]);

  function setClasses(playing: boolean) {
    const btn = btnRef.current;
    if (!btn) return;
    btn.classList.toggle('playing', playing);
    btn.classList.toggle('paused', !playing);
    btn.setAttribute('aria-label', playing ? t.musicOn : t.musicOff);
  }

  function fadeIn() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.play().then(() => {
      const iv = setInterval(() => {
        if (audio.volume < 0.8) audio.volume = Math.min(0.8, audio.volume + 0.1);
        else clearInterval(iv);
      }, 120);
      setClasses(true);
    }).catch(() => setClasses(false));
  }

  useEffect(() => {
    function start() {
      if (stateRef.current.unlocked || !stateRef.current.want) return;
      stateRef.current.unlocked = true;
      fadeIn();
    }
    const id = setTimeout(() => { stateRef.current.want = true; start(); }, 600);
    return () => clearTimeout(id);
  }, []);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      stateRef.current.want = true;
      fadeIn();
    } else {
      audio.pause();
      setClasses(false);
    }
  }

  return (
    <>
      <button ref={btnRef} id="musicBtn" className="paused" type="button" onClick={toggle} aria-label={t.musicOff}>
        <svg viewBox="0 0 24 24" className="wave">
          <rect x="4" y="9" width="2.6" height="6" rx="1.3" fill="var(--gold)" />
          <rect x="9" y="6" width="2.6" height="12" rx="1.3" fill="var(--gold)" />
          <rect x="14" y="8" width="2.6" height="8" rx="1.3" fill="var(--gold)" />
          <rect x="19" y="10" width="2.6" height="4" rx="1.3" fill="var(--gold)" />
        </svg>
      </button>
    </>
  );
}

export default function InviteView({ data }: { data: WeddingData }) {
  const t = tr(data.lang);
  const names = `${data.groom} & ${data.bride}`;

  useEffect(() => {
    document.title = `${names} — ${data.lang === 'az' ? 'Dəvət' : 'Invitation'}`;
  }, [names, data.lang]);

  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
    const id = setTimeout(() => els.forEach((el) => el.classList.add('in')), 350);
    return () => { io.disconnect(); clearTimeout(id); };
  }, []);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${data.lat.toFixed(6)},${data.lng.toFixed(6)}`;
  const dateStr = formatEventDate(data.dateISO, data.time, data.lang);
  const scriptClass = data.design === 'beige' ? 'inv-names flat' : 'inv-names cool';

  return (
    <div className="invite" data-design={data.design}>
      <Hearts />
      <main className="invite-main">
        <header className="inv-header reveal in">
          <p className="inv-eyebrow">{data.lang === 'az' ? 'Toyunuz mübarək' : 'Wedding Invitation'}</p>
          <h1 className={scriptClass}>{names}</h1>
          <p className="inv-subtitle">{t.transSubtitle}</p>
          <Ornament />
        </header>

        <PhotoFrame photoUrl={data.photoUrl} design={data.design} names={names} />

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
            <span>{dateStr}</span>
          </p>
          <p className="venue-row">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--gold-deep)" strokeWidth="1.8" strokeLinecap="round">
              <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.6" />
            </svg>
            <span>{data.venueName}{data.placeQuery ? ` · ${data.placeQuery.split(',')[0]}` : ''}</span>
          </p>
          <a className="btn-map" href={mapsUrl} target="_blank" rel="noopener noreferrer">📍 {t.mapsBtn}</a>
        </section>

        <footer className="inv-footer reveal">
          <p>{t.footerLine}</p>
          <p><span className="amp">{names}</span></p>
          <p className="inv-footer-date">{dateStr}</p>
        </footer>
      </main>

      <MusicToggle musicUrl={data.musicUrl} lang={data.lang} />
    </div>
  );
}
