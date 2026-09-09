'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DESIGN_IDS, DesignId } from '@/lib/config';
import { tr } from '@/lib/i18n';
import DesignPreview from '@/components/preview/DesignPreview';
import LivePreviewModal from '@/components/preview/LivePreviewModal';
import SiteFooter from '@/components/shared/SiteFooter';

function Ornament() {
  return (
    <svg className="catalog-orn" viewBox="0 0 150 26" fill="none" aria-hidden="true">
      <path d="M0 13 H56" stroke="#C9A24B" strokeWidth="0.8" opacity="0.7" />
      <path d="M94 13 H150" stroke="#C9A24B" strokeWidth="0.8" opacity="0.7" />
      <path d="M75 3 C71 9 68 11 63 13 C68 15 71 17 75 23 C79 17 82 15 87 13 C82 11 79 9 75 3 Z" fill="#C9A24B" />
      <circle cx="60" cy="13" r="1.6" fill="#C9A24B" />
      <circle cx="90" cy="13" r="1.6" fill="#C9A24B" />
    </svg>
  );
}

export default function CatalogPage() {
  const router = useRouter();
  const [lang, setLang] = useState<'az' | 'en'>('az');
  const [preview, setPreview] = useState<DesignId | null>(null);
  const t = tr(lang);

  return (
    <div className="catalog">
      <div className="catalog-inner">
        <div className="builder-top">
          <div className="builder-brand">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#C9A24B"><path d="M12 21C6 16 2 12.5 2 8.6 2 5.8 4.2 4 6.6 4c2 0 3.6 1.1 4.4 2.7h2C13.8 5.1 15.4 4 17.4 4 19.8 4 22 5.8 22 8.6c0 3.9-4 7.4-10 12.4z" /></svg>
            Dəvətnamə
          </div>
          <button className="lang-btn" onClick={() => setLang(lang === 'az' ? 'en' : 'az')}>{t.langBtn}</button>
        </div>

        <header className="catalog-hero">
          <div className="builder-seal">
            <svg viewBox="0 0 40 36" xmlns="http://www.w3.org/2000/svg"><path d="M20 33 C11 26 4.5 21 4.5 13.5 4.5 8.6 8.2 6 11.9 6 c3.4 0 6.2 1.9 8.1 4.6 C21.9 7.9 24.7 6 28.1 6 31.8 6 35.5 8.6 35.5 13.5 35.5 21 29 26 20 33 Z" fill="#C9A24B" /></svg>
          </div>
          <h1>{t.galleryTitle}</h1>
          <Ornament />
          <p>{t.gallerySub}</p>
          <p className="catalog-count">{t.catalogCount}</p>
        </header>

        <div className="catalog-grid-wrap">
          <div className="catalog-grid">
            {DESIGN_IDS.map((id) => (
              <section className="tcard" key={id}>
                <div className="tcard-head">
                  <h2 className="tcard-name">{t[`design_${id}` as keyof typeof t] as string}</h2>
                </div>
                <div className="tcard-body">
                  <DesignPreview design={id} />
                </div>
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
      </div>

      {preview && (
        <LivePreviewModal
          design={preview}
          lang={lang}
          onClose={() => setPreview(null)}
          onSelect={() => router.push(`/create?design=${preview}`)}
        />
      )}

      <SiteFooter lang={lang} />
    </div>
  );
}
