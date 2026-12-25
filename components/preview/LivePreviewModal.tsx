'use client';

import { useEffect, useRef, useState } from 'react';
import { OPENING_IDS } from '@/lib/config';
import type { DesignId, Lang, OpeningId, WeddingData } from '@/lib/config';
import { DESIGN_NAMES } from '@/lib/designs';
import { tr } from '@/lib/i18n';
import InviteView from '@/components/invite/InviteView';
import OpeningStage from '@/components/openings/OpeningStage';
import PhoneFrame from '@/components/shared/PhoneFrame';
import { useDemoData } from './demo';
import './preview.css';

interface LivePreviewModalProps {
  design: DesignId;
  opening: OpeningId;
  lang: Lang;
  live?: Partial<WeddingData>;
  onOpening: (opening: OpeningId) => void;
  onClose: () => void;
  onSelect: () => void;
}

export default function LivePreviewModal({ design, opening, lang, live, onOpening, onClose, onSelect }: LivePreviewModalProps) {
  const t = tr(lang);
  const dialog = useRef<HTMLDialogElement>(null);
  const [run, setRun] = useState(0);
  const [opened, setOpened] = useState(false);
  const data: WeddingData = { ...useDemoData(live), opening, design, lang };

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  const choose = (id: OpeningId) => {
    onOpening(id);
    setOpened(false);
    setRun((n) => n + 1);
  };

  return (
    <dialog ref={dialog} className="modal" aria-label={DESIGN_NAMES[design]} onClose={onClose}>
      <button className="modal-close" type="button" onClick={onClose} aria-label={t.close}>×</button>
      <PhoneFrame>
        <div className="pv-screen">
          <InviteView data={data} preview hideMap />
        </div>
        {!opened && <OpeningStage key={run} data={data} onDone={() => setOpened(true)} />}
      </PhoneFrame>
      <div className="tabs" role="group" aria-label={t.openingTitleLabel}>
        {OPENING_IDS.map((id) => (
          <button key={id} type="button" className={opening === id ? 'on' : ''} aria-pressed={opening === id} onClick={() => choose(id)}>
            {t[`opening_${id}`]}
          </button>
        ))}
      </div>
      <button className="btn" type="button" onClick={onSelect}>{t.catalogSelect}</button>
    </dialog>
  );
}
