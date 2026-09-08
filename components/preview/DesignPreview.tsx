'use client';

import { useEffect, useRef, useState } from 'react';
import type { DesignId } from '@/lib/config';
import { DESIGN_TOKENS, DESIGN_FONT } from '@/lib/designs';
import PhoneFrame from '@/components/shared/PhoneFrame';
import BackdropArt from '@/components/designs/BackdropArt';
import DesignEmblem from '@/components/designs/DesignEmblem';
import './preview.css';

export default function DesignPreview({ design }: { design: DesignId }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => setVisible(en.isIntersecting)),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={rootRef}>
      <PhoneFrame>
        <div
          className={`mini-invite ${visible ? 'live' : ''}`}
          data-design={design}
          style={DESIGN_TOKENS[design]}
        >
          <BackdropArt design={design} />
          <div className="mini-body">
            <p className="mini-eyebrow">Hörmətli Qonaqlar</p>
            <p className={`mini-names ${DESIGN_FONT[design]}`}>Bəy & Gəlin</p>
            <DesignEmblem design={design} size="sm" />
            <p className="mini-date">11 Oktyabr 2026 · 18:00</p>
            <p className="mini-venue">Toy Zalı</p>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}
