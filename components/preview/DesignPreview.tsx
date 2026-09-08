'use client';

import type { DesignId, WeddingData } from '@/lib/config';
import { DESIGN_TOKENS } from '@/lib/designs';
import { DEMO_DATA_BASE } from './LivePreviewModal';
import InviteView from '@/components/invite/InviteView';
import PhoneFrame from '@/components/shared/PhoneFrame';
import './preview.css';

export default function DesignPreview({ design }: { design: DesignId }) {
  const data: WeddingData = { ...DEMO_DATA_BASE, opening: 'envelope', design, lang: 'az' };

  return (
    <PhoneFrame>
      <div className="dp-screen" data-design={design} style={DESIGN_TOKENS[design]}>
        <InviteView data={data} preview />
      </div>
    </PhoneFrame>
  );
}
