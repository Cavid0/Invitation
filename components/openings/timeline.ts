import type { OpeningId } from '@/lib/config';

type Frames = Keyframe[] | PropertyIndexedKeyframes;

const OUT = 'cubic-bezier(.2,.75,.25,1)';
const IN = 'cubic-bezier(.55,0,.85,.4)';
const IN_OUT = 'cubic-bezier(.65,0,.3,1)';

export function playOpening(stage: HTMLElement, opening: OpeningId): Animation[] {
  const list: Animation[] = [];
  const W = stage.clientWidth;
  const H = stage.clientHeight;
  const el = (selector: string) => stage.querySelector<HTMLElement>(selector)!;
  const run = (target: Element, frames: Frames, delay: number, duration: number, easing = 'ease') => {
    list.push(target.animate(frames, { delay, duration, easing, fill: 'both' }));
  };
  const reveal = (delay: number, duration: number) => run(stage, { opacity: [1, 0] }, delay, duration);

  run(el('.hint'), { opacity: [1, 0] }, 0, 200);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reveal(0, 400);
    return list;
  }

  if (opening === 'curtain') {
    run(el('.plaque'), { transform: ['scale(1)', 'scale(.92)', 'scale(1.12)'], opacity: [1, 1, 0] }, 0, 560);
    run(el('.dim'), { opacity: [0.65, 0] }, 380, 2300, OUT);
    for (const [side, dir] of [['l', -1], ['r', 1]] as const) {
      run(
        el(`.drape.${side}`),
        [
          { transform: 'none' },
          { transform: `scaleX(.2) skewX(${-1.5 * dir}deg)`, offset: 0.78 },
          { transform: `translateX(${30 * dir}%) scaleX(.16)` }
        ],
        380, 2700, IN_OUT
      );
    }
    run(el('.valance'), { transform: ['none', 'translateY(-130%)'] }, 2150, 800, IN);
    return list;
  }

  if (opening === 'door') {
    const house = el('.house');
    const zoom = Math.max(W / house.offsetWidth, H / (house.offsetHeight * 0.72)) * 1.05;
    const shift = H / 2 - (house.offsetTop + house.offsetHeight * 0.6);
    run(el('.wreath'), { transform: ['none', 'translateY(-14%) scale(1.04)'], opacity: [1, 0] }, 0, 420);
    run(el('.leaf.l'), { transform: ['rotateY(0)', 'rotateY(82deg)'] }, 320, 1700, IN_OUT);
    run(el('.leaf.r'), { transform: ['rotateY(0)', 'rotateY(-82deg)'] }, 320, 1700, IN_OUT);
    run(house, { transform: ['none', `translateY(${shift}px) scale(${zoom})`] }, 1250, 1500, IN_OUT);
    reveal(2300, 750);
    return list;
  }

  let start: number;
  if (opening === 'envelope') {
    run(el('.seal'), { transform: ['scale(1)', 'scale(.9)', 'scale(1)'] }, 0, 320);
    run(el('.flap'), { transform: ['perspective(900px) rotateX(0deg)', 'perspective(900px) rotateX(90deg)'] }, 260, 520, 'cubic-bezier(.5,0,.9,.6)');
    run(el('.flap'), { opacity: [1, 0] }, 779, 1);
    run(el('.flap-in'), { opacity: [0, 1] }, 779, 1);
    run(el('.flap-in'), { transform: ['perspective(900px) rotateX(-90deg)', 'perspective(900px) rotateX(0deg)'] }, 780, 560, 'cubic-bezier(.15,.5,.3,1)');
    start = 1250;
  } else {
    run(el('.bow'), { transform: ['none', 'scale(1.05,.94)', 'translateY(-30%) scale(.9)'], opacity: [1, 1, 0] }, 0, 620);
    run(el('.box-body .rib'), { transform: ['scaleY(1)', 'scaleY(0)'] }, 340, 460, IN);
    run(el('.lid .rib'), { opacity: [1, 0] }, 420, 260);
    run(
      el('.lid'),
      { transform: ['none', 'translateY(-90%) rotate(-3deg)', `translate(${W * 0.3}px,${-H * 0.85}px) rotate(24deg)`] },
      720, 1050, 'cubic-bezier(.5,0,.6,1)'
    );
    start = 1150;
  }

  const card = el('.card');
  const outer = stage.getBoundingClientRect();
  const inner = card.getBoundingClientRect();
  const x = outer.left + outer.width / 2 - inner.left - inner.width / 2;
  const y = outer.top + outer.height / 2 - inner.top - inner.height / 2;
  const cover = Math.max(W / card.offsetWidth, H / card.offsetHeight) * 1.04;
  const rise = card.offsetHeight * (opening === 'gift' ? 1.02 : 0.96);
  const centered = `translate(${x}px,${y}px) scale(1.06)`;

  run(
    card,
    [
      { transform: 'translate(0,0)', easing: OUT },
      { transform: `translate(0,${-rise}px)`, offset: 0.33, easing: IN_OUT },
      { transform: centered, offset: 0.55 },
      { transform: centered, offset: 0.77, easing: IN_OUT },
      { transform: `translate(${x}px,${y}px) scale(${cover})` }
    ],
    start, 3100, 'linear'
  );
  run(card, { zIndex: [2, 7] }, start + 1000, 1);
  stage.querySelectorAll('.part').forEach((part) => run(part, { translate: ['0 0', `0 ${H}px`] }, start + 950, 900, IN));
  run(el('.txt'), { opacity: [1, 0] }, start + 2300, 280);
  reveal(start + 3000, 650);
  return list;
}
