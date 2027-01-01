export const models = [
  {id:'esp32-s3-touch-amoled-1-8-portrait', name:'Waveshare ESP32-S3 Touch AMOLED · 1.8″ V2', shape:'portrait', size:'368 × 448', audio:true},
  {id:'esp32-s3-touch-amoled-1-8-landscape', name:'Waveshare ESP32-S3 Touch AMOLED · 1.8″ V2', shape:'landscape', size:'448 × 368', audio:true},
  {id:'esp32-c3-01', name:'ESP32-C3 · 1.28″', shape:'round', size:'240 × 240', audio:false},
  {id:'esp32-s3-touch-amoled-1-75', name:'ESP32-S3 AMOLED · 1.75″', shape:'round', size:'466 × 466', audio:true}
] as const;

export function currentModel() {
  const id=new URLSearchParams(location.search).get('device');
  return models.find(m=>m.id===id) ?? models[0];
}

export function addCase(frame:HTMLElement,shape:'portrait'|'landscape') {
  frame.classList.add('sr-shell',shape);
  const parts=['sr-face','sr-aux-key','sr-usb-port'];
  if(!frame.querySelector('.device__knob')) parts.push('device__knob');
  for(const name of parts){
    const part=document.createElement('span');
    part.className=name;
    part.setAttribute('aria-hidden','true');
    frame.append(part);
  }
}

const speaker = '<svg aria-hidden="true" class="sr-speaker" viewBox="0 0 24 24"><path d="M1 8h5l7-6v20l-7-6H1Z"/><g stroke="currentColor" fill="none" stroke-width="2.3"><path class="waves" d="M16 8q4 4 0 8M19 5q7 7 0 14"/><path class="silent" d="m16 9 7 7m0-7-7 7"/></g></svg>';

export function preview(labels:(lang:string)=>Record<'device'|'round'|'portrait'|'landscape',string>) {
  const model=currentModel();
  const root=document.documentElement;
  root.dataset.shape=model.shape;
  root.dataset.wallpaperFolder=model.shape==='round'?'':model.shape+'/';
  const device=document.querySelector<HTMLElement>('.device');
  if(device && model.shape!=='round'){
    addCase(device,model.shape);
    // Attach the plug to the actual socket so it follows the case on resize.
    const cable=device.parentElement?.querySelector('.usbc-cable');
    const socket=device.querySelector('.sr-usb-port');
    if(cable && socket){
      const axis=document.createElement('span');
      axis.className='sr-plug-axis';
      axis.append(cable);
      socket.append(axis);
    }
  }
  root.dataset.audio=String(model.audio);
  if(model.audio) device?.querySelector('.status')?.insertAdjacentHTML('afterbegin',speaker);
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
  } else {
    const stage=document.querySelector('main')!;
    stage.before(label);
  }
  function translate(){
    const t=labels(picker.value);
    caption.textContent=t.device;
    select.replaceChildren(...models.map(m=>new Option(m.name.replace('ESP32-S3 Touch ','')+' · '+t[m.shape],m.id,false,m===model)));
  }
  select.onchange=()=>{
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
  }
  for(const beads of document.querySelectorAll<HTMLElement>('.beads')){
    const draw=()=>layout(beads,model);
    new MutationObserver(draw).observe(beads,{childList:true});
    draw();
  }
  const audioLesson=model.shape!=='round' && document.querySelector('[data-prayer-lesson]');
  if(!model.audio || (!audioLesson && !views && !document.querySelector('.nav-stage')))return;
  const screen=document.querySelector('.screen')!;
  for(const key of ['audio','auto'] as const){
    views?.add(new Option('',key),views.querySelector<HTMLOptionElement>('option[value="intentions"]'));
    const panel=document.createElement('div');
    panel.className='screen-panel';
    panel.dataset.screen=key;
    panel.setAttribute('aria-hidden','true');
    screen.append(panel);
    buildAudioPanel(panel,key);
  }
  // S3 uses the same slot as the C3 vibration switch, with its own volume.
  const feedback=screen.querySelector<HTMLElement>('[data-screen="settings2"]');
  if(feedback)buildAudioPanel(feedback,'settings2');
}

// lv_settings.cpp uses two lv_audio_setting tiles and one lv_auto_play_setting.
export const audioTiles = {
  audio: { title:'l059', label:'l060', volume:90 },
  auto: { title:'l061', label:'l062', response:'l063' },
  settings2: { title:'l005', label:'l064', volume:70 },
} as const;

function buildAudioPanel(panel:HTMLElement,key:keyof typeof audioTiles) {
  const tile=audioTiles[key];
  panel.classList.add('sr-sound');
  const toggle=(label:string,checked=false)=>
    `<label><span data-label="${label}"></span><input type="checkbox" role="switch"${checked?' checked':''}></label>`;
  const number=panel.querySelector('.settings__num');
  panel.innerHTML=`<strong data-label="${tile.title}"></strong>`+
    toggle(tile.label,key==='settings2')+
    ('response' in tile ? toggle(tile.response) :
      `<input type="range" min="0" max="100" value="${tile.volume}"><output>${tile.volume}%</output>`);

  if(number)panel.prepend(number);
  if('volume' in tile){
    const symbol=document.createElement('span');
    symbol.className='sr-sound-status';
    symbol.setAttribute('aria-hidden','true');
    symbol.innerHTML=speaker;
    panel.append(symbol);
  }

  // Fit long translations within the narrower chord near the top of a round screen.
  const title=panel.querySelector('strong')!;
  const fitTitle=()=>{
    if(!title.offsetWidth)return;
    const available=panel.clientWidth*(document.documentElement.dataset.shape==='round' ? .66 : .93);
    title.style.scale=String(Math.min(1,available/title.offsetWidth));
  };
  const observer=new ResizeObserver(fitTitle);
  observer.observe(panel);
  observer.observe(title);

  const slider=panel.querySelector<HTMLInputElement>('input[type=range]');
  if(!slider)return;
  const enabled=panel.querySelector<HTMLInputElement>('[role=switch]')!;
  const output=panel.querySelector('output')!;
  const updateVolume=()=>{
    output.value=slider.value+'%';
    slider.setAttribute('aria-valuetext',output.value);
    slider.style.setProperty('--volume',output.value);
  };
  slider.addEventListener('input',updateVolume);
  updateVolume();
  // Only the speech switch's LVGL callback calls setEnabled on the slider.
  if(key==='audio'){
    slider.disabled=!enabled.checked;
    enabled.addEventListener('change',()=>{slider.disabled=!enabled.checked;});
  }
}

export function soundLabels(text:(key:string)=>string) {
  if(document.documentElement.dataset.audio!=='true')return;
  for(const el of document.querySelectorAll<HTMLElement>('.sr-sound [data-label]')){
    el.textContent=text(el.dataset.label!);
  }
  for(const [key,tile] of Object.entries(audioTiles)){
    const option=document.querySelector<HTMLOptionElement>('#view-control option[value="'+key+'"]');
    if(option)option.textContent=text(tile.title);
    const slider=document.querySelector(`.sr-sound[data-screen="${key}"] input[type=range]`);
    slider?.setAttribute('aria-label',text(key==='settings2'?tile.label:tile.title).replace(/\s+/g,' ')+' (%)');
  }
}

// Same 240-unit anchors as the firmware. Walk the perimeter from bottom centre.
function layout(beads:HTMLElement,model:typeof models[number]){
  const n=beads.childElementCount;
  if(n!==59 && n!==22)return;
  const [w,h]=model.size.split(' × ').map(Number) as [number,number];
  const scale=(x:number)=>Math.floor(x*Math.min(w,h)/240);
  const m=scale(14),r=scale(36),a=m+r,b=w-a,c=h-a;
  const round=w===h, join=round?h/2+scale(110):h-m;
  const pitch=(round?2*Math.PI*scale(110):2*(w+h-4*a)+2*Math.PI*r)/55;
  const intro=(i:number)=>n===22?h/2+scale(38):join-Math.round((4-i)*pitch);
  beads.parentElement?.style.setProperty('--cross-y',100*(intro(0)-scale(32))/h+'%');
  if(round){
    // The preview already placed the outer circles on the native round path.
    Array.from(beads.children).slice(0,n===22?1:4).forEach((el,i)=>{
      const d=scale(i===0?13:9);
      Object.assign((el as HTMLElement).style,{left:100*(w/2-d/2)/w+'%',top:100*(intro(i)-d/2)/h+'%',
        width:100*d/w+'%',height:100*d/h+'%'});
    });
    return;
  }
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  const arc=' A'+r+' '+r+' 0 0 1 ';
  path.setAttribute('d','M'+w/2+' '+(h-m)+' H'+a+arc+m+' '+c+' V'+a+
    arc+a+' '+m+' H'+b+arc+(w-m)+' '+a+' V'+c+arc+b+' '+(h-m)+' Z');
  const total=path.getTotalLength();
  Array.from(beads.children).forEach((el,i)=>{
    const j=i-1;
    const point=n===22
      ? i===0 ? {x:w/2,y:intro(0)}
        : path.getPointAtLength(total*((Math.floor(j/3)+.5)/7+(j%3-1)*13/360))
      : i<4 ? {x:w/2,y:intro(i)}
        : path.getPointAtLength(total*(i-4)/55);
    const d=scale(i===0 || (n===59 && (i-4)%11===0)?15:n===22?11:10);
    Object.assign((el as HTMLElement).style,{left:100*(point.x-d/2)/w+'%',top:100*(point.y-d/2)/h+'%',
      width:100*d/w+'%',height:100*d/h+'%'});
  });
}
