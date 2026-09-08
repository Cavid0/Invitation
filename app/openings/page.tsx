'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { OPENING_IDS, OpeningId, DesignId } from '@/lib/config';
import { tr } from '@/lib/i18n';
import OpeningLoop from '@/components/preview/OpeningLoop';
import LivePreviewModal from '@/components/preview/LivePreviewModal';

function OpeningsPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const design = (searchParams.get('design') as DesignId) || 'modern';
  const [lang, setLang] = useState<'az' | 'en'>('az');
  const [preview, setPreview] = useState<OpeningId | null>(null);
  const t = tr(lang);

  return (
    <div className="catalog">
      <div className="builder-inner">
        <div className="builder-top">
          <button className="back-link" onClick={() => router.push('/')}>← {t.galleryTitle}</button>
          <button className="lang-btn" onClick={() => setLang(lang === 'az' ? 'en' : 'az')}>{t.langBtn}</button>
        </div>

        <header className="catalog-hero">
          <div className="builder-seal">
            <svg viewBox="0 0 40 36" xmlns="http://www.w3.org/2000/svg"><path d="M20 33 C11 26 4.5 21 4.5 13.5 4.5 8.6 8.2 6 11.9 6 c3.4 0 6.2 1.9 8.1 4.6 C21.9 7.9 24.7 6 28.1 6 31.8 6 35.5 8.6 35.5 13.5 35.5 21 29 26 20 33 Z" fill="#C9A24B" /></svg>
          </div>
          <h1>{t.openingTitleLabel}</h1>
          <p>{t.gallerySub}</p>
        </header>

        <div className="catalog-grid-wrap">
          <div className="catalog-grid openings-grid">
            {OPENING_IDS.map((id) => (
              <section className="tcard" key={id}>
                <div className="tcard-head">
                  <h2 className="tcard-name">{t[`opening_${id}` as keyof typeof t] as string}</h2>
                  <span className="tcard-badge">{t.catalogBadge}</span>
                </div>
                <div className="tcard-body loop-body">
                  <div className="loop-phone">
                    <OpeningLoop opening={id} />
                  </div>
                </div>
                <div className="tcard-actions">
                  <button className="tcard-btn ghost" type="button" onClick={() => setPreview(id)}>
                    {t.catalogLive}
                  </button>
                  <button className="tcard-btn solid" type="button" onClick={() => router.push(`/create?design=${design}&opening=${id}`)}>
                    {t.catalogSelect}
                  </button>
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>

      {preview && (
        <LivePreviewModal
          design={design}
          opening={preview}
          withOpening
          lang={lang}
          onClose={() => setPreview(null)}
          onSelect={() => router.push(`/create?design=${design}&opening=${preview}`)}
        />
      )}
    </div>
  );
}

export default function OpeningsPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100dvh', background: '#0D0A0B' }} />}>
      <OpeningsPageInner />
    </Suspense>
  );
}
