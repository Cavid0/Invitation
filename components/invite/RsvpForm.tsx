'use client';

import { useState } from 'react';
import type { WeddingData } from '@/lib/config';
import { tr } from '@/lib/i18n';

export default function RsvpForm({ data, names }: { data: WeddingData; names: string }) {
  const t = tr(data.lang);
  const [name, setName] = useState('');
  const [coming, setComing] = useState<'yes' | 'no'>('yes');
  const [count, setCount] = useState(2);
  const [sent, setSent] = useState(false);

  const send = () => {
    if (!name.trim()) return;
    const msg = data.lang === 'az'
      ? `Salam! ${names} toyuna cavabım: ${name.trim()} — ${coming === 'yes' ? `gələcəyəm (${count} nəfər)` : 'gələ bilməyəcəyəm'}.`
      : `Hello! My RSVP for ${names}'s wedding: ${name.trim()} — ${coming === 'yes' ? `attending (${count} guests)` : 'unable to attend'}.`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
    setSent(true);
  };

  return (
    <section className="rsvp-card reveal">
      {sent ? (
        <p className="rsvp-thanks">{t.rsvpSent}</p>
      ) : (
        <>
          <h2 className="rsvp-title">{t.rsvpTitle}</h2>
          <input
            className="rsvp-input"
            type="text"
            value={name}
            placeholder={t.rsvpNamePh}
            onChange={(e) => setName(e.target.value)}
          />
          <div className="rsvp-choices">
            <button type="button" className={`rsvp-chip ${coming === 'yes' ? 'on' : ''}`} onClick={() => setComing('yes')}>{t.rsvpComing}</button>
            <button type="button" className={`rsvp-chip ${coming === 'no' ? 'on' : ''}`} onClick={() => setComing('no')}>{t.rsvpNotComing}</button>
          </div>
          {coming === 'yes' && (
            <div className="rsvp-count">
              <span>{t.rsvpGuests}</span>
              <div className="rsvp-stepper">
                <button type="button" onClick={() => setCount(Math.max(1, count - 1))}>−</button>
                <b>{count}</b>
                <button type="button" onClick={() => setCount(Math.min(10, count + 1))}>+</button>
              </div>
            </div>
          )}
          <button className="rsvp-send" type="button" onClick={send} disabled={!name.trim()}>{t.rsvpSend}</button>
        </>
      )}
    </section>
  );
}
