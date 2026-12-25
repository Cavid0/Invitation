'use client';

import type { DesignId, Lang, WeddingData } from '@/lib/config';
import InviteView from '@/components/invite/InviteView';
import PhoneFrame from '@/components/shared/PhoneFrame';
import { useDemoData } from './demo';
import './preview.css';

export default function DesignPreview({ design, lang, live, still = false }: { design: DesignId; lang: Lang; live?: Partial<WeddingData>; still?: boolean }) {
  const demo = useDemoData(live);
  return (
    <PhoneFrame>
      <div className={`pv-screen ${still ? 'still' : ''}`}>
        <InviteView data={{ ...demo, opening: 'envelope', design, lang }} preview hideMap={still} />
      </div>
    </PhoneFrame>
  );
}
