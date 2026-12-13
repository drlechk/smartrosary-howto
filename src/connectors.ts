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
  // Stop before the casing and use an outline to identify the icon inside the display.
  const y = battery ? (knob?.top ?? body.top) - 5 : end.top;
  device.classList.toggle('sr-show-battery',battery);
  const point = (a: number,b: number) => new DOMPoint(a,b).matrixTransform(matrix);
  const tip = point(x,y);
  if (box.bottom <= body.top) {
    const start = point(Math.max(box.left+16, Math.min(box.right-16,x)),box.bottom);
    const bend = point(x, (box.bottom + Math.min(y,body.top))/2);
    path.setAttribute('d',`M${start.x} ${start.y} V${bend.y} H${tip.x} V${tip.y}`);
  } else {
    const start = point(box.left,box.top+Math.min(40,box.height/2));
    const bend = point((body.right+box.left)/2, Math.min(body.top,y)-16);
    path.setAttribute('d',`M${start.x} ${start.y} H${bend.x} V${bend.y} H${tip.x} V${tip.y}`);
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
