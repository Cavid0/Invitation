'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DESIGN_IDS, DesignId } from '@/lib/config';
import { tr } from '@/lib/i18n';
import DesignPreview from '@/components/preview/DesignPreview';
import LivePreviewModal from '@/components/preview/LivePreviewModal';

export default function CatalogPage() {
  const router = useRouter();
  const [lang, setLang] = useState<'az' | 'en'>('az');
  const [preview, setPreview] = useState<DesignId | null>(null);
  const t = tr(lang);

  return (
    <div className="catalog">
      <div className="builder-inner">
        <div className="builder-top">
          <div className="builder-brand">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#C9A24B"><path d="M12 21C6 16 2 12.5 2 8.6 2 5.8 4.2 4 6.6 4c2 0 3.6 1.1 4.4 2.7h2C13.8 5.1 15.4 4 17.4 4 19.8 4 22 5.8 22 8.6c0 3.9-4 7.4-10 12.4z" /></svg>
            Dəvətnamə
          </div>
          <button className="lang-btn" onClick={() => setLang(lang === 'az' ? 'en' : 'az')}>{t.langBtn}</button>
        </div>

        <div className="builder-hero">
          <div className="builder-seal">
            <svg viewBox="0 0 40 36" xmlns="http://www.w3.org/2000/svg"><path d="M20 33 C11 26 4.5 21 4.5 13.5 4.5 8.6 8.2 6 11.9 6 c3.4 0 6.2 1.9 8.1 4.6 C21.9 7.9 24.7 6 28.1 6 31.8 6 35.5 8.6 35.5 13.5 35.5 21 29 26 20 33 Z" fill="#C9A24B" /></svg>
          </div>
          <h1>{t.galleryTitle}</h1>
          <p>{t.gallerySub}</p>
          <p className="catalog-count">{t.catalogCount}</p>
        </div>

        <div className="catalog-grid">
          {DESIGN_IDS.map((id) => (
            <section className="tcard" key={id}>
              <div className="tcard-head">
                <h2 className="tcard-name">{t[`design_${id}` as keyof typeof t] as string}</h2>
                <span className="tcard-badge">{t.catalogBadge}</span>
              </div>
              <DesignPreview design={id} />
              <div className="tcard-actions">
                <button className="tcard-btn ghost" type="button" onClick={() => setPreview(id)}>
                  {t.catalogLive}
                </button>
                <button className="tcard-btn solid" type="button" onClick={() => router.push(`/create?design=${id}`)}>
                  {t.catalogSelect}
                </button>
              </div>
            </section>
          ))}
        </div>
      </div>

      {preview && (
        <LivePreviewModal
          design={preview}
          lang={lang}
          onClose={() => setPreview(null)}
          onSelect={() => router.push(`/create?design=${preview}`)}
        />
      )}
    </div>
  );
}
