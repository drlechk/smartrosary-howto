// Work in viewport coordinates, then transform into the scaled SVG.
const svg = document.querySelector<SVGSVGElement>('.howto-connector');
const path = svg?.querySelector('path');
const card = document.querySelector('.howto-card');
const device = document.querySelector('.device');
const cable = document.querySelector('.usbc-cable');
let target: Element | null = null;

function draw() {
  const matrix = svg?.getScreenCTM()?.inverse();
  if (!matrix || !path || !card || !device || !target) return;
  const box = card.getBoundingClientRect();
  const body = device.getBoundingClientRect();
  const end = target.getBoundingClientRect();
  const kind = target.matches('.battery') ? 'battery' : target.matches('.device__knob-hit') ? 'key' : 'plug';
  const point = (a: number,b: number) => new DOMPoint(a,b).matrixTransform(matrix);
  path.setAttribute('d',calloutPath(box,body,end,document.documentElement.dataset.shape,kind,point));
}

export function calloutPath(
  box: DOMRectReadOnly, body: DOMRectReadOnly, end: DOMRectReadOnly,
  shape: string | undefined, kind: 'battery' | 'key' | 'plug',
  point: (x: number,y: number) => DOMPointReadOnly
) {
  const x = end.left + end.width / 2;
  const y = end.top + end.height / 2;
  const tip = point(end.right + 4,y);
  let d: string;
  // A straight line is enough whenever the target projects onto the card edge.
  if (box.bottom <= body.top) {
    const blocked = kind === 'battery' && shape === 'landscape';
    if (!blocked && x >= box.left+14 && x <= box.right-14) {
      const start = point(x,box.bottom);
      d = `M${start.x} ${start.y} V${point(x,end.top-4).y}`;
    } else {
      // Leave space between the USB plug and the second key.
      const lane = blocked ? body.left + body.width*.64 : x;
      const start = point(Math.max(box.left+14,Math.min(box.right-14,lane)),box.bottom);
      const side = point(lane < x || x > box.right-14 ? end.left-4 : end.right+4,y);
      d = `M${start.x} ${start.y} V${side.y} H${side.x}`;
    }
  } else if (box.right <= body.left) {
    // Desktop portrait charging: approach the plug from above the case.
    if (kind === 'plug') {
      const start = point(box.right,box.top+22);
      const above = point(x,end.top-4);
      d = `M${start.x} ${start.y} H${above.x} V${above.y}`;
    } else {
      const start = point(box.right,y);
      d = `M${start.x} ${start.y} H${point(end.left-4,y).x}`;
    }
  } else if (kind === 'key' && shape === 'landscape') {
    // Approach the lower edge so the line misses the other key and USB socket.
    const start = point(box.left,box.top+18);
    const below = point(x,end.bottom+4);
    d = `M${start.x} ${start.y} H${below.x} V${below.y}`;
  } else if (y >= box.top+6 && y <= box.bottom-6) {
    d = `M${point(box.left,y).x} ${tip.y} H${tip.x}`;
  } else {
    const start = point(box.left+18,y < box.top+6 ? box.top : box.bottom);
    d = `M${start.x} ${start.y} V${tip.y} H${tip.x}`;
  }
  return d;
}

if (svg && card && device) {
  const observer = new ResizeObserver(draw);
  for (const element of [svg,card,device]) observer.observe(element);
  document.addEventListener('sr-callout',event => {
    target = (event as CustomEvent<Element>).detail;
    device.classList.toggle('sr-show-battery',target.matches('.battery'));
    draw();
  });
  const followCable = () => {
    draw();
    if (cable?.getAnimations().some(animation => animation.playState === 'running')) {
      requestAnimationFrame(followCable);
    }
  };
  cable?.addEventListener('transitionstart',followCable);
  cable?.addEventListener('transitionend',draw);
}
