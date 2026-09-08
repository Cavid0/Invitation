'use client';

import { useEffect, useRef, useState } from 'react';
import type { DesignId } from '@/lib/config';
import { DESIGN_TOKENS, DESIGN_FRAME, DESIGN_FONT } from '@/lib/designs';
import PhoneFrame from '@/components/shared/PhoneFrame';
import BackdropArt from '@/components/designs/BackdropArt';
import './preview.css';

const DEMO_PHOTO =
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80';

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
            <p className="mini-eyebrow">{DESIGN_FONT[design] === 'modern' ? 'Wedding' : 'Toyunuz mübarək'}</p>
            <p className={`mini-names ${DESIGN_FONT[design]}`}>İlkin & Anaxanım</p>
            <div className={`mini-frame mini-frame-${DESIGN_FRAME[design]}`}>
              <span className="mini-photo" style={{ backgroundImage: `url(${DEMO_PHOTO})` }} />
            </div>
            <p className="mini-date">11 Oktyabr 2026 · 18:00</p>
            <p className="mini-venue">Everest Hall</p>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}
