import './project-links';
import './language-links';
import './connectors';
import { stepCards } from './step-cards';
import { enableTheme } from './theme';
import { muteHint, language, preferredLanguage, powerKeyHint, words } from './manual-text';
import { manual, deviceMenuHelp } from './manual';

const pages = [
  ['010_onoff.html','power'], ['011_charging.html','charge'],
  ['020_nav.html','nav'], ['030_praying.html','prayer']
] as const;

// Run before the lesson scripts read the document language. In the manuals
// this bundle is deferred, so the same selector is already available there.
const languagePicker=document.querySelector<HTMLSelectElement>('#howto-language-control');
if(languagePicker){
  const key='sr-howto-lang';
  let saved: string | null = null;
  try { saved=localStorage.getItem(key); } catch { /* Storage is optional. */ }
  const requested=new URLSearchParams(location.search).get('lang');
  document.documentElement.lang=languagePicker.value=preferredLanguage(requested,document.documentElement.dataset.locale ?? null,saved,navigator.language);
  languagePicker.addEventListener('change',()=>{
    try { localStorage.setItem(key,languagePicker.value); } catch { /* The URL still carries the choice. */ }
  });
  // Safari can restore a previous form value when navigating through history.
  window.addEventListener('pageshow',()=>{languagePicker.value=document.documentElement.lang;});
}

function setupNavigation() {
  const picker=document.querySelector<HTMLSelectElement>('#howto-language-control')!;
  const tabs=document.querySelector<HTMLElement>('#tutorials')!;
  const select=document.querySelector<HTMLSelectElement>('#howto-selector')!;
  const book=document.querySelector<HTMLAnchorElement>('#manual-link')!;
  const mobile=document.querySelector<HTMLSelectElement>('#screen-picker');
  const current=location.pathname.split('/').pop()?.replace(/-[a-z]{2}\.html$/,'.html');
  const handbook=document.querySelector<HTMLElement>('#manual[data-dashboard],#manual[data-companion]');
  const quick = document.createElement('details');
  quick.className='quick-start';
  const summary=document.createElement('summary');
  const list=document.createElement('div');
  quick.append(summary,list);
  document.addEventListener('click',event=>{
    if(!quick.contains(event.target as Node)) quick.open=false;
  });
  quick.addEventListener('keydown',event=>{
    if(event.key==='Escape'){quick.open=false;summary.focus();}
  });
  // WebKit can blur the summary with no relatedTarget before a link's click.
  document.addEventListener('focusin',event=>{
    if(!quick.contains(event.target as Node)) quick.open=false;
  });
  const urlFor=(file:string)=>{
    const url=new URL(file,location.href);
    if (document.documentElement.dataset.locale && /^(guide|dashboard|companion)\.html$/.test(file)) {
      url.pathname=url.pathname.replace(/\.html$/,'-'+picker.value+'.html');
    } else url.searchParams.set('lang',picker.value);
    const device=document.querySelector<HTMLSelectElement>('#model')?.value ?? currentModel().id;
    if(file!=='companion.html' || location.search.includes('device='))url.searchParams.set('device',device);
    return url.href;
  };
  // Keep the book shortcut beside the compact menu on smaller screens.
  const compact = matchMedia('(max-width:1180px)');
  function placeBook() {
    if (compact.matches) select.after(book);
    else quick.after(book);
  }
  compact.addEventListener('change',placeBook);
  function render() {
    const t=words(language(picker.value));
    const onward = document.getElementById('continue-lesson') as HTMLAnchorElement | null;
    const index = pages.findIndex(([file])=>file===current);
    if (onward && index >= 0 && index < pages.length-1) {
      onward.href = urlFor(pages[index+1]![0]);
      onward.textContent = t((['continueCharge','continueNav','continuePrayer'] as const)[index]!);
    }
    tabs.setAttribute('aria-label',t('learn'));
    select.setAttribute('aria-label',t('learn'));
    tabs.replaceChildren(quick);
    placeBook();
    select.replaceChildren();
    list.replaceChildren();
    const group=document.createElement('optgroup');
    group.label=summary.textContent=t('quickStart');
    select.append(group);
    const link=(where:HTMLElement,file:string,title:string)=>{
      const a=document.createElement('a');
      a.href=urlFor(file);
      a.textContent=title;
      const active=file===current;
      if(active)a.setAttribute('aria-current','page');
      where.append(a);
      (where===list?group:select).append(new Option(title,file,false,active));
    };
    link(list,'guide.html#installation',t('installation'));
    for(const [file,key] of pages)link(list,file,t(key));
    select.add(new Option(t('manual'),'guide.html',false,current==='guide.html'));
    link(tabs,'companion.html',t('appGuide'));
    link(tabs,'dashboard.html',t('dashboardHelp'));
    if(handbook){
      const chapters=document.createElement('optgroup');
      chapters.label=t('section');
      for(const section of handbook.querySelectorAll('.manual-layout section')){
        const hash='#'+section.id;
        chapters.append(new Option(section.querySelector('h2')!.textContent!,hash,false,location.hash===hash));
      }
      select.append(chapters);
    }
    if(current==='guide.html')book.setAttribute('aria-current','page');
    book.href=urlFor('guide.html');
    book.title=t('manual');
    book.setAttribute('aria-label',t('manual'));
    book.querySelector('span')!.textContent=t('manual');
    if(mobile)mobile.setAttribute('aria-label',t('screen'));
    picker.setAttribute('aria-label',t('language'));
  }
  select.onchange=()=>{
    if(select.value.startsWith('#'))location.hash=select.value;
    else location.assign(urlFor(select.value));
  };
  if(handbook){
    handbook.querySelector('input')!.addEventListener('input',render);
    addEventListener('hashchange',()=>{select.value=location.hash||current||'';});
    if(handbook.hasAttribute('data-dashboard')){
      document.querySelector('.sr-wordmark span')!.textContent=words(language(picker.value))('dashboardHelp');
    }
  }
  picker.addEventListener('change',render);
  document.addEventListener('modelchange',render);
  window.addEventListener('load',render,{once:true});
  render();
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target instanceof HTMLSelectElement||e.target instanceof HTMLInputElement)return;
    const direction=({ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'} as Record<string,string>)[e.key];
    if(!direction)return;
    const id=mobile?'nav-device-'+direction:direction==='left'?'howto-prev':direction==='right'?'howto-next':'';
    const button=document.getElementById(id);
    const target=button?.hidden && id==='howto-next' ? document.getElementById('continue-lesson') : button;
    if(target && !target.hasAttribute('disabled') && !target.hidden){e.preventDefault();target.click();}
  });
}

addEventListener('DOMContentLoaded',()=>{
  const root=document.getElementById('manual');
  enableTheme();
  if(root)manual(root);
  setupNavigation();
  // Lessons set up their first step on load. Let fonts and connectors settle before revealing it.
  window.addEventListener('load',async()=>{
    await document.fonts.ready;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      const html=document.documentElement;
      if(!html.hasAttribute('data-starting'))return;
      delete html.dataset.starting;
      html.dataset.ready='';
    }));
  },{once:true});
});

import { preview, soundLabels, currentModel } from './profiles';

if(document.querySelector('.howto-stage,.nav-stage')){
  preview(lang=>{
    const t=words(language(lang));
    return {device:t('device'),round:t('round'),portrait:t('portrait'),landscape:t('landscape')};
  });
  const model=currentModel();
  function showPrayerTiles(lang:string, lesson?:string) {
    const folder=model.shape==='round'?(model.audio?'amoled175/':''):model.shape+'/';
    const shots:Record<string,string>={};
    for(const key of ['mysteries','mystery','more','menu','menuStats','menuSettings','menuDisplay','menuPower',
                      'intentions','parts1','parts2','parts3','parts4','confirm5','confirm6','confirm0','scheduledIntention',
                      'settings1','settings5','settings6','settings7','settingsUsb','datetime','clockFormat','menuSettingsExpiry','touch','touchPoint','touchCheck','touchSave'])shots[key]=key;
    if(model.shape!=='round'){
      for(const key of ['wifiOff','wifi','wifiApp','sd','sdInfo','sdDelete','sdReload'])shots[key]=key;
    }
    if(model.audio){
      shots.diag='diag';
      shots.menuSound='menuSound';
      shots.theme='theme';
      if(lesson){shots.audio='audio'; shots.auto='auto'; shots.audioOn='audioOn';}
    }else shots.settings2='vibrationOff';
    if(document.querySelector('.nav-stage')){
      shots['intentions-list']='intentionsList';
      for(const key of ['Durations','Totals','Sets','Parts'])shots['stats-'+key.toLowerCase()]='stats'+key;
    }
    for(const panel of document.querySelectorAll<HTMLElement>('.screen-panel[data-screen]')){
      const key=shots[panel.dataset.screen!];
      if(!key)continue;
      const shot=panel.querySelector<HTMLImageElement>('.sr-picker-shot') ?? new Image();
      shot.alt='';
      shot.className='sr-picker-shot';
      shot.src='screens/'+language(lang)+'/'+folder+key+'.webp';
      if(!shot.parentNode)panel.append(shot);
    }
  }
  // Animate only the two endpoints. Unrelated tiles can occupy the same
  // position in different menu branches and must never cross the display.
  function slideScreens(panels:HTMLElement[],view:string,x:number,y:number){
    const from=panels.find(p=>p.classList.contains('screen-panel--active'));
    const to=panels.find(p=>p.dataset.screen===view);
    if(!to)return;
    for(const panel of panels){
      panel.getAnimations().forEach(animation=>animation.cancel());
      panel.style.transition='none';
      panel.style.transform='none';
      panel.style.visibility=panel===to?'visible':'hidden';
      panel.classList.toggle('screen-panel--active',panel===to);
      panel.setAttribute('aria-hidden',String(panel!==to));
    }
    if(!from||from===to||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const slide={duration:230,easing:'ease-out'};
    const move=(sign:number)=>'translate3d('+x*100*sign+'%,'+y*100*sign+'%,0)';
    from.animate([{visibility:'visible',transform:'none'},{visibility:'visible',transform:move(-1)}],slide);
    to.animate([{transform:move(1)},{transform:'none'}],slide);
  }
  Object.assign(window,{slideScreens,showPrayerTiles, soundLabels, stepCards, profileCopy(key:string,lang:string){
    const t=words(language(lang));
    if(key==='menu')return {body:deviceMenuHelp(model,language(lang))};
    if(key==='scheduledIntention')return {body:t('scheduledIntention')};
    if(key==='powerKey')return {body:powerKeyHint(model.shape,t)};
    if(key==='settingsUsb')return {body:t('usbOff')+' '+t('usbAvailability')};
    if(key==='unplug')return {title:t('unplugTitle'),body:t('usbOff')+' '+t('usbAvailability')};
    if(key==='datetime'){
      const url=new URL('guide.html',location.href);
      url.searchParams.set('lang',lang);
      url.searchParams.set('device',model.id);
      url.hash='clock';
      return {body:t('clockSet'), help:t('warning'), href:url.href};
    }
    if(model.audio){
      if(key==='audio'){
        const url=new URL('guide.html',location.href);
        url.searchParams.set('lang',lang);
        url.searchParams.set('device',model.id);
        url.hash='voice';
        return {title:t('speech'),body:t('voiceRoute'),help:t('installation'),href:url.href};
      }
      if(key==='auto')return {title:t('auto'),body:t('autoHelp')};
      if(key==='settings2')return {title:t('bell'),body:t('bellHelp')};
      if(key==='off')return {title:t('power'),body:t('s3power')};
      if(key==='prayer6')return {body:t('nextBead')};
      if(key==='prayer9')return {body:t('finishPrayer')};
    }
    if(key==='mysteries'||key==='prayer1')return {body:t('tiles')};
    if(key==='mystery'||key==='prayer2')return {body:t(model.shape==='round'?'startAtRound':'startAt')};
    if(key==='prayer3')return {title:t('prayNow'),body:t('returnPrayer')};
    if(key==='prayer10')return {body:t(model.shape==='round'?'chapletTiles':'chapletSwipe')};
    if(model.shape!=='round'){
      if(key==='startSpeech')return {title:t('voiceStart'),body:t('voicePress')};
      if(key==='mute')return {title:t('muteTitle'),body:muteHint(model.shape,t)};
      if(key==='settings5')return {body:t('orientation')};
      if(key==='plug')return {body:t('socket')+' '+t('plug')};
    }
    return undefined;
  }});
}
