'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { DesignId, Lang, OpeningId } from '@/lib/config';
import { DESIGN_FILTERS, DESIGN_NAMES } from '@/lib/designs';
import type { FilterId } from '@/lib/designs';
import { tr } from '@/lib/i18n';
import InviteView from '@/components/invite/InviteView';
import OpeningStage from '@/components/openings/OpeningStage';
import { useDemoData } from '@/components/preview/demo';
import DesignPreview from '@/components/preview/DesignPreview';
import LivePreviewModal from '@/components/preview/LivePreviewModal';
import PhoneFrame from '@/components/shared/PhoneFrame';
import SiteFooter from '@/components/shared/SiteFooter';

const FILTERS = Object.keys(DESIGN_FILTERS) as FilterId[];

function HeroPhone({ lang }: { lang: Lang }) {
  const [opened, setOpened] = useState(false);
  const data = { ...useDemoData(), design: 'olive' as const, opening: 'envelope' as const, lang };
  return (
    <PhoneFrame>
      <div className="pv-screen">
        <InviteView data={data} preview hideMap />
      </div>
      {!opened && <OpeningStage data={data} onDone={() => setOpened(true)} />}
    </PhoneFrame>
  );
}

export default function CatalogPage() {
  const router = useRouter();
  const [lang, setLang] = useState<Lang>('az');
  const [filter, setFilter] = useState<FilterId>('all');
  const [preview, setPreview] = useState<DesignId | null>(null);
  const [opening, setOpening] = useState<OpeningId>('envelope');
  const t = tr(lang);

  const select = (design: DesignId, withOpening = false) =>
    router.push(`/create?design=${design}${withOpening ? `&opening=${opening}` : ''}`);

  return (
    <div className="site">
      <header className="top wrap">
        <span className="brand">Dəvətnamə</span>
        <button className="text-btn" type="button" onClick={() => setLang(lang === 'az' ? 'en' : 'az')}>{t.langBtn}</button>
      </header>

      <main>
        <section className="hero wrap">
          <div className="hero-copy">
            <h1>{t.heroTitle}</h1>
            <p>{t.heroText}</p>
            <a className="btn" href="#designs">{t.heroCta}</a>
          </div>
          <div className="hero-phone"><HeroPhone lang={lang} /></div>
        </section>

        <section className="wrap" id="designs">
          <div className="cat-head">
            <h2>{DESIGN_FILTERS[filter].length} {t.designsWord}</h2>
            <div className="filters" role="group" aria-label={t.filterLabel}>
              {FILTERS.map((id) => (
                <button key={id} type="button" className={filter === id ? 'on' : ''} aria-pressed={filter === id} onClick={() => setFilter(id)}>
                  {t[`filter_${id}`]}
                </button>
              ))}
            </div>
          </div>
          <div className="grid">
            {DESIGN_FILTERS[filter].map((id) => (
              <article className="item" key={id}>
                <div className="shot">
                  <DesignPreview design={id} lang={lang} still />
                  <button className="shot-hit" type="button" aria-label={`${DESIGN_NAMES[id]}: ${t.catalogLive}`} onClick={() => setPreview(id)} />
                </div>
                <div className="item-row">
                  <h3>{DESIGN_NAMES[id]}</h3>
                  <button className="btn small" type="button" onClick={() => select(id)}>{t.select}</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {preview && (
        <LivePreviewModal
          design={preview}
          opening={opening}
          lang={lang}
          onOpening={setOpening}
          onClose={() => setPreview(null)}
          onSelect={() => select(preview, true)}
        />
      )}

      <SiteFooter lang={lang} />
    </div>
  );
}
