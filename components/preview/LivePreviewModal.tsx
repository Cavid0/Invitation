'use client';

import { useEffect, useState } from 'react';
import type { DesignId, OpeningId, WeddingData } from '@/lib/config';
import { DEFAULT_MUSIC, DEFAULT_PHOTO } from '@/lib/config';
import { tr } from '@/lib/i18n';
import OpeningStage from '@/components/openings/OpeningStage';
import InviteView from '@/components/invite/InviteView';
import PhoneFrame from '@/components/shared/PhoneFrame';
import './preview-modal.css';

export const DEMO_DATA_BASE = {
  groom: 'İlkin',
  bride: 'Anaxanım',
  dateISO: '2026-10-11',
  time: '18:00',
  venueName: 'Everest Hall',
  lat: 40.409264,
  lng: 49.867092,
  placeQuery: 'Bakı',
  photoUrl: DEFAULT_PHOTO,
  musicUrl: DEFAULT_MUSIC
};

interface LivePreviewModalProps {
  design: DesignId;
  opening?: OpeningId;
  lang: 'az' | 'en';
  onClose: () => void;
  onSelect: () => void;
}

export default function LivePreviewModal({ design, opening: initialOpening, lang, onClose, onSelect }: LivePreviewModalProps) {
  const t = tr(lang);
  const [opening, setOpening] = useState<OpeningId>(initialOpening ?? 'envelope');
  const [phase, setPhase] = useState<'opening' | 'invite'>('opening');

  useEffect(() => {
    document.body.classList.add('locked');
    return () => document.body.classList.remove('locked');
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const data: WeddingData = { ...DEMO_DATA_BASE, opening, design, lang };

  return (
    <div className="lpm-overlay" role="dialog" aria-modal="true">
      <div className="lpm-top">
        <button className="lpm-close" type="button" onClick={onClose} aria-label="Close">✕</button>
      </div>

      {phase === 'opening' ? (
        <PhoneFrame className="lpm-phone">
          <OpeningStage data={data} onDone={() => setPhase('invite')} />
        </PhoneFrame>
      ) : (
        <PhoneFrame className="lpm-phone">
          <div className="lpm-screen">
            <InviteView data={data} preview />
          </div>
        </PhoneFrame>
      )}

      <div className="lpm-actions">
        {phase === 'invite' && (
          <div className="lpm-replay-row">
            {(['envelope', 'curtain', 'gift', 'door'] as OpeningId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`lpm-open-chip ${opening === id ? 'on' : ''}`}
                onClick={() => {
                  setOpening(id);
                  setPhase('opening');
                }}
              >
                {t[`opening_${id}` as keyof typeof t] as string}
              </button>
            ))}
          </div>
        )}
        <button className="btn-gold" type="button" onClick={onSelect}>
          {t.catalogSelect}
        </button>
      </div>
    </div>
  );
}
