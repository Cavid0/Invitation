'use client';

import type { OpeningId } from '@/lib/config';
import './loop.css';

export default function OpeningLoop({ opening }: { opening: OpeningId }) {
  if (opening === 'envelope') {
    return (
      <div className="loop loop-env" aria-hidden="true">
        <div className="lp-env">
          <div className="lp-env-body" />
          <div className="lp-env-flap" />
          <div className="lp-env-card" />
          <div className="lp-env-seal" />
        </div>
      </div>
    );
  }
  if (opening === 'curtain') {
    return (
      <div className="loop loop-curtain" aria-hidden="true">
        <div className="lp-curtain-stage">
          <div className="lp-c-glow" />
          <div className="lp-c left"><i /><i /><i /><i /></div>
          <div className="lp-c right"><i /><i /><i /><i /></div>
        </div>
      </div>
    );
  }
  if (opening === 'gift') {
    return (
      <div className="loop loop-gift" aria-hidden="true">
        <div className="lp-gift">
          <div className="lp-g-box" />
          <div className="lp-g-lid" />
          <div className="lp-g-bow"><i /><i /><b /></div>
          <div className="lp-g-glow" />
        </div>
      </div>
    );
  }
  return (
    <div className="loop loop-door" aria-hidden="true">
      <div className="lp-door-arch">
        <div className="lp-d-light" />
        <div className="lp-d left" />
        <div className="lp-d right" />
        <div className="lp-d-knob l" />
        <div className="lp-d-knob r" />
      </div>
    </div>
  );
}
