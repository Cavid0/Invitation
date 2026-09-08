'use client';

import type { OpeningId } from '@/lib/config';

export default function OpeningLoop({ opening }: { opening: OpeningId }) {
  switch (opening) {
    case 'envelope':
      return (
        <div className="lp lp-env" aria-hidden="true">
          <div className="lp-env-body" />
          <div className="lp-env-card" />
          <div className="lp-env-face" />
          <div className="lp-env-flap" />
          <div className="lp-env-seal" />
        </div>
      );
    case 'curtain':
      return (
        <div className="lp lp-c" aria-hidden="true">
          <div className="lp-c-glow" />
          <div className="lp-c-panel l" />
          <div className="lp-c-panel r" />
        </div>
      );
    case 'gift':
      return (
        <div className="lp lp-gift" aria-hidden="true">
          <div className="lp-g-box" />
          <div className="lp-g-lid" />
          <div className="lp-g-bow" />
          <div className="lp-g-glow" />
        </div>
      );
    case 'door':
      return (
        <div className="lp lp-door" aria-hidden="true">
          <div className="lp-door-glow" />
          <div className="lp-door-leaf l" />
          <div className="lp-door-leaf r" />
        </div>
      );
    default:
      return null;
  }
}
