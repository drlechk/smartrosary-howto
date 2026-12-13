// Measure in SVG coordinates, including when a device is scaled for a small screen.
const svg = document.querySelector<SVGSVGElement>('.howto-connector');
const path = svg?.querySelector('path');
const card = document.querySelector('.howto-card');
const device = document.querySelector('.device');
const screen = device?.querySelector('.screen');
let target: Element | null = null;

function draw() {
  const matrix = svg?.getScreenCTM()?.inverse();
  if (!matrix || !path || !card || !device || !screen || !target) return;
  const box = card.getBoundingClientRect();
  const body = device.getBoundingClientRect();
  const end = target.getBoundingClientRect();
  const battery = target.matches('.battery');
  const knob = device.querySelector('.device__knob')?.getBoundingClientRect();
  const x = end.left + end.width / 2;
  const y = battery ? end.top + end.height / 2 : end.top;
  // Approach the battery from the side. The elbow stays clear of the power button.
  const approach = battery && knob ? knob.right + 26 : x;
  device.classList.toggle('sr-show-battery',battery);
  const point = (a: number,b: number) => new DOMPoint(a,b).matrixTransform(matrix);
  const tip = point(x,y);
  const corner = point(approach,y);
  const finish = battery ? `H${point(end.right+5,y).x}` : '';
  if (box.bottom <= body.top) {
    const start = point(Math.max(box.left+16, Math.min(box.right-16,approach)),box.bottom);
    const bend = point(approach, (box.bottom + Math.min(y,body.top))/2);
    path.setAttribute('d',`M${start.x} ${start.y} V${bend.y} H${corner.x} V${tip.y}${finish}`);
  } else {
    const start = point(box.left,box.top+Math.min(40,box.height/2));
    const bend = point((body.right+box.left)/2, Math.min(knob?.top ?? body.top, y)-32);
    path.setAttribute('d',`M${start.x} ${start.y} H${bend.x} V${bend.y} H${corner.x} V${tip.y}${finish}`);
  }
}

if (svg && card && device) {
  const observer = new ResizeObserver(draw);
  for (const element of [svg,card,device]) observer.observe(element);
  document.addEventListener('sr-callout',event => {
    target = (event as CustomEvent<Element>).detail;
    draw();
  });
  document.querySelector('.usbc-cable')?.addEventListener('transitionend',draw);
}
export {};
