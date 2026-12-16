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
  const kind = target.matches('.battery') ? 'battery' : target.matches('.device__knob-hit,.sr-aux-key') ? 'key' : 'plug';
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
  const width = box.right - box.left;
  const height = box.bottom - box.top;
  const inset = Math.min(48, width * .145);
  const clearance = Math.min(48, height * .25);
  const stacked = box.bottom <= body.top && box.left < body.left + body.width && box.right > body.left;

  // Approach the lower side key from outside the case, clear of the upper key and port.
  if (shape === 'portrait' && kind === 'key') {
    const tip = point(end.right+4,y);
    if (stacked) {
      const lane = body.left + body.width + 16;
      const start = point(Math.min(box.right-inset,lane),box.bottom);
      const bend = point(lane,(box.bottom+body.top)/2);
      const detour = start.x === bend.x ? '' : ` V${bend.y} H${bend.x}`;
      return `M${start.x} ${start.y}${detour} V${tip.y} H${tip.x}`;
    }
    const start = point(box.left,Math.max(box.top+clearance,Math.min(box.bottom-clearance,y)));
    const lane = point((box.left+end.right)/2,y);
    const detour = start.y === tip.y ? '' : ` H${lane.x} V${tip.y}`;
    return `M${start.x} ${start.y}${detour} H${tip.x}`;
  }

  if (stacked) {
    // Stay beside the top-mounted cable or crown on narrow layouts.
    const avoidCable = shape === 'landscape' && kind !== 'key';
    const avoidCrown = shape === 'round' && kind === 'battery';
    const lane = avoidCable || avoidCrown ? body.left + body.width * .66 : x;
    const startX = Math.max(box.left + inset, Math.min(box.right - inset, lane));
    if (startX === x) {
      const start = point(x,box.bottom);
      return `M${start.x} ${start.y} V${point(x,end.top-4).y}`;
    }
    // A bend should have a full horizontal leg, even near a rounded corner.
    const fromLeft = startX < x;
    const edge = fromLeft ? end.left-4 : end.right+4;
    const start = point(fromLeft ? Math.min(startX,edge-24) : Math.max(startX,edge+24),box.bottom);
    const side = point(edge,y);
    return `M${start.x} ${start.y} V${side.y} H${side.x}`;
  }

  const fromLeft = box.right <= body.left;
  const edge = fromLeft ? box.right : box.left;
  // Route above the housing to the plug or top key, clear of the second key.
  if (kind === 'plug' && shape === 'round') {
    // The C3 and round S3 charge from the left. Cross the free space
    // above the crown, then drop straight down to the moving plug.
    const lane = Math.min(body.top - 36, box.top + height / 2);
    const start = point(edge, Math.max(box.top + clearance, lane));
    const above = point(x,end.top-4);
    return `M${start.x} ${start.y} H${above.x} V${above.y}`;
  }
  if ((fromLeft && kind === 'plug') || kind === 'key') {
    const start = point(edge, Math.min(body.top-32, box.top + Math.min(64,height*.38)));
    const above = point(x,end.top-4);
    return `M${start.x} ${start.y} H${above.x} V${above.y}`;
  }
  const tip = point(fromLeft ? end.left-4 : end.right+4,y);
  if (y >= box.top+clearance && y <= box.bottom-clearance) {
    return `M${point(edge,y).x} ${tip.y} H${tip.x}`;
  }
  if (y < box.top-24 || y > box.bottom+24) {
    const start = point(edge + (fromLeft ? -1 : 1)*width*.28,y < box.top ? box.top : box.bottom);
    return `M${start.x} ${start.y} V${tip.y} H${tip.x}`;
  }
  const start = point(edge,(box.top+box.bottom)/2);
  const vertical = point(x,y < (box.top+box.bottom)/2 ? end.top+end.height+4 : end.top-4);
  return `M${start.x} ${start.y} H${vertical.x} V${vertical.y}`;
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
