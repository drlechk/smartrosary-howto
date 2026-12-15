import './language-links';
import './connectors';
import { stepCards } from './step-cards';
import { enableTheme } from './theme';
import { language, words } from './manual-text';
import { manual } from './manual';

const pages = [
  ['010_onoff.html','power'], ['011_charging.html','charge'],
  ['020_nav.html','nav'], ['030_praying.html','prayer']
] as const;

function setupNavigation() {
  const picker=document.querySelector<HTMLSelectElement>('#howto-language-control')!;
  const tabs=document.querySelector<HTMLElement>('#tutorials')!;
  const select=document.querySelector<HTMLSelectElement>('#howto-selector')!;
  const book=document.querySelector<HTMLAnchorElement>('#manual-link')!;
  const mobile=document.querySelector<HTMLSelectElement>('#screen-picker');
  const current=location.pathname.split('/').pop();
  const dashboardOnly=document.querySelector('#manual[data-dashboard]');
  const urlFor=(file:string)=>{
    const url=new URL(file,location.href);
    url.searchParams.set('lang',picker.value);
    const device=document.querySelector<HTMLSelectElement>('#model')?.value;
    if(device)url.searchParams.set('device',device);
    return url.href;
  };
  function render() {
    const t=words(language(picker.value));
    tabs.setAttribute('aria-label',t(dashboardOnly?'dashboardHelp':'learn'));
    select.setAttribute('aria-label',t(dashboardOnly?'section':'learn'));
    tabs.replaceChildren();
    select.replaceChildren();
    if(dashboardOnly){
      document.querySelector('.sr-wordmark span')!.textContent=t('dashboardHelp');
      select.add(new Option(t('dashboardHelp'),''));
      for(const section of dashboardOnly.querySelectorAll('.manual-layout section')){
        select.add(new Option(section.querySelector('h2')!.textContent!,section.id,false,location.hash==='#'+section.id));
      }
    } else for(const [file,key] of pages){
      const a=document.createElement('a');
      a.href=urlFor(file);
      a.textContent=t(key);
      if(file===current)a.setAttribute('aria-current','page');
      tabs.append(a);
      select.add(new Option(t(key),file,false,current===file));
    }
    if(current==='guide.html'){
      book.setAttribute('aria-current','page');
      select.add(new Option(t('manual'),'guide.html',false,true));
    }
    book.href=urlFor('guide.html');
    book.title=t('manual');
    book.setAttribute('aria-label',t('manual'));
    book.querySelector('span')!.textContent=t('manual');
    if(mobile)mobile.setAttribute('aria-label',t('screen'));
    picker.setAttribute('aria-label',t('language'));
  }
  if(dashboardOnly){
    select.onchange=()=>{
      if(select.value) location.hash=select.value;
      else { location.hash=''; window.scrollTo(0,0); }
    };
    addEventListener('hashchange',()=>{select.value=location.hash.slice(1);});
    dashboardOnly.querySelector('input')!.addEventListener('input',render);
  } else select.onchange=()=>location.assign(urlFor(select.value));
  picker.addEventListener('change',render);
  document.addEventListener('modelchange',render);
  window.addEventListener('load',render,{once:true});
  render();
  if(mobile){
    const map=document.getElementById('nav-map')!;
    const sync=()=>{
      mobile.replaceChildren();
      map.querySelectorAll<HTMLButtonElement>('.nav-map__item').forEach((item,index)=>{
        const title=item.getAttribute('aria-label') ?? '';
        item.title=title;
        mobile.add(new Option(title,String(index),false,item.hasAttribute('aria-current')));
      });
    };
    sync();
    new MutationObserver(sync).observe(map,{childList:true});
    mobile.onchange=()=>map.querySelectorAll<HTMLButtonElement>('.nav-map__item')[mobile.selectedIndex]?.click();
  }
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target instanceof HTMLSelectElement||e.target instanceof HTMLInputElement)return;
    const direction=({ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'} as Record<string,string>)[e.key];
    if(!direction)return;
    const id=mobile?'nav-device-'+direction:direction==='left'?'howto-prev':direction==='right'?'howto-next':'';
    const target=document.getElementById(id);
    if(target && !target.hasAttribute('disabled') && !target.hidden){e.preventDefault();target.click();}
  });
}

addEventListener('DOMContentLoaded',()=>{
  const root=document.getElementById('manual');
  if(root)manual(root);
  enableTheme();
  setupNavigation();
});

import { preview, soundLabels, currentModel } from './profiles';

if(document.querySelector('.howto-stage,.nav-stage')){
  preview(lang=>{
    const t=words(language(lang));
    return {device:t('device'),round:t('round'),portrait:t('portrait'),landscape:t('landscape')};
  });
  const model=currentModel();
  Object.assign(window,{soundLabels, stepCards, profileCopy(key:string,lang:string){
    const t=words(language(lang));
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
        return {title:t('speech'),body:t('voiceHelp'),help:t('installation'),href:url.href};
      }
      if(key==='auto')return {title:t('auto'),body:t('autoHelp')};
      if(key==='settings2')return {title:t('bell'),body:t('bellHelp')};
      if(key==='off')return {title:t('power'),body:t('s3power')};
      if(key==='prayer6')return {body:t('nextBead')};
      if(key==='prayer9')return {body:t('finishPrayer')};
    }
    if(model.shape!=='round'){
      if(key==='settings5')return {body:t('orientation')};
      if(key==='plug')return {body:t('socket')+' '+t('plug')};
    }
    return undefined;
  }});
}
