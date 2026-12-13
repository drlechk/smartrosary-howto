export const models = [
  {id:'esp32-c3-01', name:'ESP32-C3 · 1.28″', shape:'round', size:'240 × 240', audio:false},
  {id:'esp32-s3-touch-amoled-1-75', name:'ESP32-S3 AMOLED · 1.75″', shape:'round', size:'466 × 466', audio:true},
  {id:'esp32-s3-touch-amoled-1-8-portrait', name:'Waveshare ESP32-S3 Touch AMOLED · 1.8″ V2', shape:'portrait', size:'368 × 448', audio:true},
  {id:'esp32-s3-touch-amoled-1-8-landscape', name:'Waveshare ESP32-S3 Touch AMOLED · 1.8″ V2', shape:'landscape', size:'448 × 368', audio:true}
] as const;

export function currentModel() {
  let id=new URLSearchParams(location.search).get('device');
  try { id ??= localStorage.getItem('sr-model'); } catch { /* private browsing */ }
  return models.find(m=>m.id===id) ?? models[2];
}
export function remember(id:string) {
  try { localStorage.setItem('sr-model',id); } catch { /* keep using URL */ }
}

export function preview(labels:(lang:string)=>Record<'device'|'round'|'portrait'|'landscape',string>) {
  const model=currentModel();
  const root=document.documentElement;
  root.dataset.shape=model.shape;
  root.dataset.wallpaperFolder=model.shape==='round'?'':model.shape+'/';
  if(model.shape!=='round'){
    const device=document.querySelector('.device');
    for(const name of ['sr-aux-key','sr-usb-port']){
      const part=document.createElement('span');
      part.className=name;
      part.setAttribute('aria-hidden','true');
      device?.append(part);
    }
  }
  root.dataset.audio=String(model.audio);
  const views=document.querySelector<HTMLSelectElement>('.stage #view-control');
  const picker=document.querySelector<HTMLSelectElement>(views?'#language-control':'#howto-language-control')!;
  const label=document.createElement('label');
  label.className='sr-model';
  const caption=document.createElement('span');
  const select=document.createElement('select');
  select.id='model';
  label.append(caption,select);
  if(views) {
    views.closest('label')!.before(label);
    const lang=new URLSearchParams(location.search).get('lang');
    if(lang && Array.from(picker.options).some(o=>o.value===lang && !o.disabled))picker.value=lang;
  } else document.querySelector('main')!.before(label);
  function translate(){
    const t=labels(picker.value);
    caption.textContent=t.device;
    select.replaceChildren(...models.map(m=>new Option(m.name.replace('ESP32-S3 Touch ','')+' · '+t[m.shape],m.id,false,m===model)));
  }
  select.onchange=()=>{
    remember(select.value);
    const url=new URL(location.href);
    url.searchParams.set('device',select.value);
    url.searchParams.set('lang',picker.value);
    location.assign(url.href);
  };
  picker.addEventListener('change',translate);
  addEventListener('load',translate);
  if(!views)new MutationObserver(translate).observe(root,{attributes:true,attributeFilter:['lang']});
  translate();

  if(model.shape!=='round'){
    const rotations=model.shape==='portrait'?['0°','180°','Auto']:['90°','270°','Auto'];
    document.querySelectorAll('.settings__orientation-roller span').forEach((row,i)=>{
      row.textContent=rotations[i]??'';
    });
    for(const beads of document.querySelectorAll<HTMLElement>('.beads')){
      const draw=()=>layout(beads,model.shape==='portrait');
      new MutationObserver(draw).observe(beads,{childList:true});
      draw();
    }
  }
  if(!model.audio || (!views && !document.querySelector('.nav-stage')))return;
  const screen=document.querySelector('.screen')!;
  for(const key of ['audio','auto']){
    views?.add(new Option('',key),views.querySelector<HTMLOptionElement>('option[value="intentions"]'));
    const panel=document.createElement('div');
    panel.className='screen-panel sr-sound';
    panel.dataset.screen=key;
    panel.setAttribute('aria-hidden','true');
    panel.innerHTML=key==='audio'?
      `<strong data-label="l059"></strong>
       <label><span data-label="l060"></span><input type="checkbox" role="switch" checked></label>
       <label><input type="range" min="0" max="100" value="60"><output>60%</output></label>`:
      `<strong data-label="l061"></strong>
       <label><span data-label="l062"></span><input type="checkbox" role="switch"></label>
       <label><span data-label="l063"></span><input type="checkbox" role="switch"></label>`;
    panel.querySelectorAll('label').forEach(el=>{
      for(const type of ['pointerdown','touchstart','mousedown','click'])el.addEventListener(type,e=>e.stopPropagation());
    });
    const slider=panel.querySelector<HTMLInputElement>('[type=range]');
    if(slider)slider.oninput=()=>{panel.querySelector('output')!.value=slider.value+'%'};
    screen.append(panel);
  }
}

export function soundLabels(text:(key:string)=>string) {
  if(document.documentElement.dataset.audio!=='true')return;
  for(const el of document.querySelectorAll<HTMLElement>('.sr-sound [data-label]')){
    el.textContent=text(el.dataset.label!);
  }
  for(const [key,id] of [['audio','l059'],['auto','l061']] as const){
    const option=document.querySelector<HTMLOptionElement>('#view-control option[value="'+key+'"]');
    if(option)option.textContent=text(id);
  }
  const slider=document.querySelector('.sr-sound [type=range]');
  slider?.setAttribute('aria-label',text('l059')+' (%)');
  const bell=document.querySelector('[id$="settings2-option-haptic"]');
  if(bell)bell.textContent=text('l064');
}

// Same 240-unit anchors as the firmware. Walk the perimeter from bottom centre.
function layout(beads:HTMLElement,portrait:boolean){
  const n=beads.childElementCount;
  if(n!==59 && n!==22)return;
  const w=portrait?368:448, h=portrait?448:368;
  const scale=(x:number)=>Math.floor(x*368/240);
  const m=scale(14),r=scale(36),a=m+r,b=w-a,c=h-a;
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  const arc=' A'+r+' '+r+' 0 0 1 ';
  path.setAttribute('d','M'+w/2+' '+(h-m)+' H'+a+arc+m+' '+c+' V'+a+
    arc+a+' '+m+' H'+b+arc+(w-m)+' '+a+' V'+c+arc+b+' '+(h-m)+' Z');
  const total=path.getTotalLength(), start=h/2+scale(62);
  Array.from(beads.children).forEach((el,i)=>{
    const j=i-1;
    const point=n===22
      ? i===0 ? {x:w/2,y:(h-m+h/2+scale(54))/2}
        : path.getPointAtLength(total*((Math.floor(j/3)+.5)/7+(j%3-1)*13/360))
      : i<4 ? {x:w/2,y:start+i*(h-m-(portrait?scale(18):0)-start)/(portrait?3:4)}
        : path.getPointAtLength(total*(i-4)/55);
    const d=scale(i===0 || (n===59 && (i-4)%11===0)?10:8);
    Object.assign((el as HTMLElement).style,{left:100*(point.x-d/2)/w+'%',top:100*(point.y-d/2)/h+'%',
      width:100*d/w+'%',height:100*d/h+'%'});
  });
}
