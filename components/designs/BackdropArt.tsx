import type { DesignId } from '@/lib/config';
import { DESIGN_BG } from '@/lib/designs';

export default function BackdropArt({ design }: { design: DesignId }) {
  const bg = DESIGN_BG[design];
  if (!bg) return null;
  return (
    <div className="design-bg">
      <img src={bg.src} alt="" draggable={false} loading="lazy" />
      {bg.veil && <div className="design-veil" style={{ background: bg.veil }} />}
    </div>
  );
}
