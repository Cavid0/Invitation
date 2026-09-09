'use client';

import type { DesignId } from '@/lib/config';

const VIDEO_SRC = 'https://upload.wikimedia.org/wikipedia/commons/b/b0/Kikuyu_wedding_ceremony_dances.webm';
const VIDEO_POSTER = 'https://thumb.wikimedia.org/wikipedia/commons/b/b0/Kikuyu_wedding_ceremony_dances.webm/640px-Kikuyu_wedding_ceremony_dances.webm.jpg';

const STOCK = {
  memories: [
    'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1596457221755-b96bc3a6df18?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1583939411023-14783179e581?auto=format&fit=crop&w=800&q=75'
  ],
  album: [
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=75'
  ]
};

function AddSlot() {
  return (
    <div className="gal-slot gal-add" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" width="22" height="22">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M12 8v8M8 12h8" />
      </svg>
      <span>+</span>
    </div>
  );
}

function Img({ src, cls }: { src: string; cls?: string }) {
  return <img src={src} alt="" loading="lazy" className={cls} draggable={false} />;
}

function VideoSlot() {
  return (
    <video
      className="gal-video"
      src={VIDEO_SRC}
      poster={VIDEO_POSTER}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
    />
  );
}

export default function GalleryView({ design, gallery }: { design: DesignId; gallery?: string[] }) {
  const g = gallery || [];
  const at = (i: number, stockKey?: 'memories' | 'album') => {
    const own = g[i];
    if (own) return <Img src={own} />;
    if (stockKey && STOCK[stockKey][i] !== undefined) return <Img src={STOCK[stockKey][i]} />;
    return <AddSlot />;
  };

  if (design === 'cinema') {
    return (
      <section className="gal-cinema reveal">
        <div className="gal-strip">
          <div className="gal-strip-item">{at(0)}</div>
          <div className="gal-strip-item">{at(1)}</div>
          <div className="gal-strip-item"><VideoSlot /></div>
        </div>
      </section>
    );
  }

  if (design === 'album') {
    return (
      <section className="gal-album reveal">
        <div className="gal-pola p1">{at(0, 'album')}</div>
        <div className="gal-pola p2">{at(1, 'album')}</div>
        <div className="gal-pola p3">{at(2, 'album')}</div>
        <div className="gal-pola p4">{at(3, 'album')}</div>
        <div className="gal-pola p5">{at(4)}</div>
      </section>
    );
  }

  // memories — mozaika 2-1-2
  return (
    <section className="gal-memories reveal">
      <div className="gal-row">
        <div className="gal-cell">{at(0, 'memories')}</div>
        <div className="gal-cell">{at(1, 'memories')}</div>
      </div>
      <div className="gal-cell gal-video-cell"><VideoSlot /></div>
      <div className="gal-row">
        <div className="gal-cell">{at(2, 'memories')}</div>
        <div className="gal-cell">{at(3, 'memories')}</div>
      </div>
      <div className="gal-row">
        <div className="gal-cell">{at(4)}</div>
        <div className="gal-cell">{at(5)}</div>
      </div>
    </section>
  );
}
