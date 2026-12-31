import { muteHint, language, powerKeyHint, words, type Language, type Message } from './manual-text';
import { addCase, models, currentModel } from './profiles';
import { companionChapters, appImage } from './companion';
import { installation } from './installation';

function frameShot(frame:HTMLElement,photo:HTMLImageElement,shape:Model['shape'] | undefined) {
  frame.replaceChildren();
  if(!shape){ frame.append(photo); return; }
  const bezel=document.createElement('span');
  const glass=document.createElement('span');
  bezel.className='device__bezel';
  glass.className='glass-overlay';
  glass.setAttribute('aria-hidden','true');
  bezel.append(photo,glass);
  frame.append(bezel);
  if(shape==='round'){
    frame.classList.add('device');
    const knob=el('span');
    knob.className='device__knob';
    knob.setAttribute('aria-hidden','true');
    frame.append(knob);
  } else addCase(frame,shape);
}

type Step = { title:string; body:string };
type Copy = {
  onoff:{steps:Step[]}; charging:{steps:Step[]}; praying:{steps:Step[]};
  nav:{points: Record<string,Step>; historyHint:string; legendHint:string};
};
declare global {
  interface Window { SmartRosaryHowtoI18n: { dictionaries:Record<string,{tutorials:Copy}> } }
}

export { models };
type Model = typeof models[number];
type Item = Step & { image:string; battery?:{label:string;href:string}; link?:string; action?:{href:string; label:string} };
export type Chapter = { id:Message; items:Item[]; tutorial?:{href:string; label:string} };
const dashboard = 'https://drlechk.github.io/smartrosary-dashboard/';

const chromeFlag = 'chrome://flags/#enable-webmcp-testing';
const aiGuide = [
  ['p','webmcpChrome'],
  ['h4','webmcpHelp'], ['p','webmcpConnect'], ['blockquote','webmcpBattery'],
  ['blockquote','webmcpTotals'], ['blockquote','webmcpYear'], ['blockquote','webmcpPackage'],
  ['blockquote','webmcpSchedule'], ['p','webmcpReview'],
  ['p','webmcpPrivacy'], ['h4','webmcpChat'],
  ['p','webmcpDraft'], ['blockquote','webmcpExample'], ['h4','webmcpSave'],
  ['p','webmcpUpload'], ['p','webmcpDates'],
  ['h4','webmcpSkill'], ['p','webmcpSkillInfo'], ['p','webmcpSkillChat'],
  ['p','webmcpSkillClaude'], ['p','webmcpSkillGemini'], ['p','webmcpSkillCLI'], ['p','webmcpSkillBridge'], ['p','webmcpSkillCheck']
] as const;

function webPage(lang:Language) {
  const t = words(lang);
  return (image:string,title:Message,body:Message):Item => ({
    image, title:t(title), body:image==='webmcp-light' ? aiGuide.map(([,key])=>t(key).replace('{flag}',chromeFlag)).join('\n\n') : [t(body), image==='intentions-editor' ? t('readerHelp')+'\n\n'+t('intentionExpiry') :
      image==='intentionsTitle' ? t('intentionDuration')+'\n\n'+t('schedulePicture')+'\n\n'+t('plannerSave') :
      image==='sd-browser-light' ? t('mysteryOpenings')+'\n\n'+t('mysteryZip') :
      image==='sd-browser-backups-light' ? t('sdBackupProgressHelp') : ''].filter(Boolean).join('\n\n'),
    link:['backupOptions','dashboard-start','dashboard-sync','dashboard-browsers'].includes(image) ? dashboard+'#overviewTitle' :
      image==='entryOptions' || image==='history-editor' ? dashboard+'#historyEditorTitle' :
      image==='wallpaper-search' ? dashboard+'#wpTitle' :
      image.startsWith('sd-browser') ? dashboard+'#filesTitle' :
      image==='prayer-wallpapers' || image==='webmcp-light' ? dashboard+'#settingsTitle' :
      image==='intentions-editor' ? dashboard+'#intentionsEditorTitle' :
      image.endsWith('Title') ? dashboard+'#'+image :
      'https://drlechk.github.io/smartrosary-'+(image==='listen'?'audio':image)+'/'
  });
}

function usbConsent(model:Model, lang:Language):Item[] {
  if(model.id==='esp32-c3-01') return [];
  const t=words(lang);
  return [{image:'usbConsent',title:t('connect').replace('Bluetooth','USB'),body:t('usbConnectHelp')}];
}

export function dashboardChapters(lang:Language, model:Model=models[0]):Chapter[] {
  const t = words(lang);
  const page = webPage(lang);
  return [
    {id:'overviewTitle',items:[
      page('dashboard-start','startDashboard','startDashboardHelp'),
      page('dashboard-browsers','mobileBrowser','browserHelp'),
      {image:'consent',title:t('connect'),body:t('connectHelp')+'\n\n'+t('fix')},
      ...usbConsent(model,lang),
      page('dashboard-sync','syncTitle','syncHelp'),
      {...page('overviewTitle','live','liveHelp'),body:t('liveHelp')+' '+t('liveStatus')},
      page('overviewTitle','backup','backupHelp'),
      page('backupOptions','components','componentsHelp')
    ]},
    {id:'historyTitle',items:[
      page('historyTitle','period','review'),
      page('history-editor','editor','editHelp'),
      {...page('entryOptions','entry','entryHelp'),body:t('entryHelp')+'\n\n'+t('clockHistory')}
    ]},
    {id:'avgTitle',items:[page('avgTitle','durations','averages')]},
    {id:'intentionsTitle',items:[
      page('intentionsTitle','planner','transfer'),
      page('intentions-editor','write','plan')
    ]},
    {id:'wpTitle',items:[page('wallpaper-search','searchImages','searchImagesHelp'),{...page('wpTitle','images','wall'),body:t('wall')+'\n\n'+t('wallFiles')+'\n\n'+t('fileAssignment')}]},
    {id:'filesTitle',items:[
      page('sd-browser-light','sdFiles','sdFilesHelp'),
      page('sd-browser-backups-light','sdBackupTitle','sdBackupHelp')
    ]},
    {id:'rcTitle',items:[page('rcTitle','remote','remoteHelp')]},
    {id:'settingsTitle',items:[{...page('settingsTitle','controls','options'),body:[t('options'),t('config'),t('idleTimer'),t('usbOff')+' '+t('usbAvailability'),t('masterMute'),...(model.audio?[t('soundPreview')]:[])].join('\n\n')},{...page('prayer-wallpapers','wallpaperRules','wallpaperRulesHelp'),body:[t('wallpaperRulesHelp'),t('prayerDefaults'),...(model.shape==='round'?[]:[t('mysteryOpenings'),t('packPreviews')])].join('\n\n')},page('webmcp-light','webmcp','webmcpHelp')]}
  ];
}

export function deviceMenuHelp(model:Model,lang:Language){
  const copy=window.SmartRosaryHowtoI18n.dictionaries[lang]!.tutorials.nav.points;
  const extra=model.shape!=='round'?'rectShortcuts':model.audio?'soundShortcuts':'hapticShortcuts';
  return copy.menu!.body+' '+copy[extra]!.body;
}

export function chapters(model:Model, lang:Language):Chapter[] {
  const t = words(lang);
  const copy = window.SmartRosaryHowtoI18n.dictionaries[lang]!.tutorials;
  const point = (image:string, body?:string):Item => {
    const source = copy.nav.points[image]!;
    return {image,title:source.title,body:body ?? source.body};
  };
  const page = webPage(lang);
  const prayer = (start:number,end:number) => copy.praying.steps.slice(start,end)
    .map((step,i)=>{
      const index=start+i;
      if(index===2)return {image:'praying2',title:step.title,body:t(model.shape==='round'?'startAtRound':'startAt')};
      if(index===3)return {image:'praying3',title:t('prayNow'),body:t('returnPrayer')};
      if(index===10)return {image:'praying10',title:step.title,body:t(model.shape==='round'?'chapletTiles':'chapletSwipe')+' '+step.body};
      const body=model.audio && index===6 ? t('nextBead') :
        model.audio && index===9 ? t('finishPrayer') : step.body;
      return {image:'praying'+index,title:step.title,body};
    });
  const guide:Chapter[] = [];
  function add(id:Message,...items:Item[]) { guide.push({id,items}); }
  guide.push({
    id:'intro',
    tutorial:{href:'010_onoff.html?lang='+lang+'&device='+model.id,label:t('startTutorial')},
    items:[
      {image:'power-off',title:t('power'),body:model.audio?[powerKeyHint(model.shape,t),t('s3power')].filter(Boolean).join(' '):copy.onoff.steps[0]!.body+' '+copy.onoff.steps[3]!.body},
      {image:'splash',title:copy.onoff.steps[1]!.title,body:copy.onoff.steps[1]!.body},
      {image:'charging1',title:t('charge'),body:(model.shape==='round'?'':t('socket')+' ')+t('plug')+'\n\n'+t('usbOff')+' '+t('usbAvailability')}
    ]
  });
  const usbLabel=model.shape==='round'
    ? (model.audio?'ESP32-S3 Touch AMOLED 1.75':'Smart Rosary ESP32-C3')
    : 'Waveshare 1.8 V2 · '+model.shape;
  const install=installation(lang,model.id,usbLabel);
  const setup=page('web-installer','installer','installHelp');
  setup.link+='?device='+model.id+'#installation';
  if (install.battery) setup.battery=install.battery;
  setup.body=install.steps.map((step,i)=>(i+(install.battery ? 2 : 1))+'. '+step).join('\n\n')+'\n\n'+install.update;
  setup.image=model.audio && model.shape==='round'?'install175':'web-installer';
  const voiceAction=install.voice ? {
    href:setup.link!.replace('#installation','#otaAudioBox'),label:install.voice.action
  } : undefined;
  setup.action=voiceAction;
  if(install.voice) setup.body+='\n\n'+install.voice.update.split('\n\n')[0];
  if (install.battery) {
    setup.body=t('computerSetup')+'\n\n'+setup.body;
  }
  add('installation',setup);
  if (install.battery) {
    guide[guide.length-1]!.items.push({
      image:'setup-android',title:t('androidGuide'),body:t('androidSetup'),
      link:'https://drlechk.github.io/smartrosary-web-installer/?setup=android&lang='+(lang==='la'?'en':lang)
    });
  }
  if(install.voice) {
    const toneStep:Item={image:'tone-update-light',title:t('soundChoice'),body:install.voice.update.split('\n\n').at(-1)!,
      link:'https://drlechk.github.io/smartrosary-web-installer/?setup=existing#separateSounds'};
    guide[guide.length-1]!.items.push(toneStep);
  }
  add('clock',{image:'warning',title:t('warning'),body:t('clockSync')},
    point('datetime',t('clockSet')),point('clockFormat'),
    {...page('history-editor','editor','editHelp'),body:t('clockHistory')});
  add('nav',point('rosary',t('directions')+' '+t('arrowHelp')+(model.shape==='round'?'':' '+t('hostStatus'))),point('menu',deviceMenuHelp(model,lang)),
    {image:'quick',title:t('quickPanel'),body:t('quickHelp')},
    {image:'quickBrightness',title:t('quickLight'),body:t('quickLightHelp')},
    {image:'gallery',title:t('quickGallery'),body:t('quickGalleryHelp')},
    ...(model.shape==='round' ? [] : [point('wifiOff'),point('sd')]),
    point('mysteries',t('tiles')+' '+t('scheduledIntention')),
    point('mystery',t(model.shape==='round'?'startAtRound':'startAt')),
    {image:'wallpaper',title:copy.nav.points.wallpaper!.title,body:t('wall')});
  if(model.shape!=='round') add('sdGuide',point('sd',t('cardStart')),point('sdSetup'),
    point('sdInfo'),{image:'sdBackup',title:t('sdBackupTitle'),body:t('sdBackupHelp')},
    {image:'sdBackupProgress',title:t('sdBackupProgressTitle'),body:t('sdBackupProgressHelp')},
    point('sdReload'),point('sdDelete'),point('sdProgress'),point('wifi'),point('wifiApp'),
    page('sd-browser-light','sdFiles','sdFilesHelp'));
  add('rosary',{image:'praying0',title:t('rosary'),body:t('turn')},...prayer(2,10));
  add('mercy',{image:'mercy',title:t('mercy'),body:t('mercySteps')});
  add('peace',...prayer(10,15));
  add('intent',point('intentionsList',copy.nav.points.intentionsList!.body+' '+t('listScroll')),point('intentions'),
    {image:'scheduledIntention',title:t('autoHeading'),body:t('scheduledIntention')+' '+t('intentionPreview')},
    page('intentions-editor','intent','plan'),
    page('intentionsTitle','intent','transfer'));
  const withLegend = (text:string) => text+'\n\n'+copy.nav.legendHint;
  add('stats',point('menuStats'),point('statsHistory',withLegend(t('chart')+' '+copy.nav.historyHint)),
    point('statsDurations'),point('statsTotals'),
    point('statsSets',withLegend(copy.nav.points.statsSets!.body)),point('statsParts'),
    page('avgTitle','stats','averages'));
  add('settings',point('menuSettings'),point('menuDisplay'),
    point('settings5',[model.shape==='round'?copy.nav.points.settings5!.body:t('orientation'),model.audio?t('lastRotation'):''].filter(Boolean).join(' ')),
    ...(model.audio ? [point('menuSound'),point('theme'),{image:'bell',title:t('bell'),body:t('soundDefaults')+' '+t('bellHelp')}] : [{...point('settings2'),image:'vibrationOff'}]),
    point('menuPower'),point('settings1'),point('settings6'),
    point('settingsUsb',t('usbSwitch')+'\n\n'+t('usbAvailability')),point('datetime',t('time')),point('clockFormat'),point('menuSettingsExpiry'),point('touch'),point('touchPoint'),point('touchCheck'),point('touchSave'),point('settings7'),
    ...(model.audio ? [point('diag',t('diagHelp'))] : []));
  if(model.audio && install.voice) add('voice',{
    image:'audio',title:t('speech'),action:voiceAction,
    body:[t('soundDefaults'),t('voiceRoute'),t('voicePress'),install.voice.example,install.voice.update].join('\n\n')
  },
    {image:'auto',title:t('auto'),body:t('autoHelp')+' '+t('peaceManual')},
    ...(model.shape==='round'?[]:[{image:'muted',title:t('muteTitle'),body:muteHint(model.shape,t)+' '+t('muteDetail')}]),
    page('listen','listen','listenHelp'));
  add('web',page('dashboard-start','startDashboard','startDashboardHelp'),
    page('dashboard-browsers','mobileBrowser','browserHelp'),
    {image:'consent',title:t('connect'),body:t('connectHelp')},
    ...usbConsent(model,lang),
    page('dashboard-sync','syncTitle','syncHelp'),
    {...page('overviewTitle','live','liveHelp'),body:t('liveHelp')+' '+t('liveStatus')},{...page('settingsTitle','settings','config'),body:[t('config'),t('idleTimer'),t('usbOff')+' '+t('usbAvailability'),...(model.audio?[t('masterMute'),t('soundPreview')]:[])].join('\n\n')},
    {...page('prayer-wallpapers','wallpaperRules','wallpaperRulesHelp'),body:[t('wallpaperRulesHelp'),t('prayerDefaults'),...(model.shape==='round'?[]:[t('mysteryOpenings'),t('packPreviews')])].join('\n\n')},
    page('webmcp-light','webmcp','webmcpHelp'),
    page('rcTitle','remote','remoteHelp'),
    page('wallpaper-search','searchImages','searchImagesHelp'),
    {...page('wpTitle','screen','wall'),body:t('wall')+'\n\n'+t('wallFiles')+'\n\n'+t('fileAssignment')});
  add('maintenance',page('overviewTitle','backup','backupHelp'),page('backupOptions','components','componentsHelp'),
    point('reboot'),...['restored','updated'].map(image=>({...point('reboot'),image})),point('failed'),
    page('historyTitle','stats','review'),
    page('history-editor','editor','editHelp'),
    page('entryOptions','entry','entryHelp'));
  add('trouble',{image:'settings7',title:t('trouble'),body:t('fix')});
  return guide;
}

export function screenshot(row:Item,lang:Language,model:Model) {
  if(row.image==='power-off') return 'screens/power-off.svg';
  if(row.image==='splash') {
    const folder=model.shape==='round'?(model.audio?'':'c3/'):model.shape+'/';
    return '../bg/'+folder+'splash.png';
  }
  const hardwareDependent=!row.link || row.image.endsWith('Title') ||
    ['intentions-editor','history-editor','web-installer','prayer-wallpapers','wallpaper-search'].includes(row.image);
  const amoled=model.shape==='round' && model.audio &&
    (['overviewTitle','settingsTitle','wpTitle','avgTitle','historyTitle','intentionsTitle','rcTitle','prayer-wallpapers','wallpaper-search','history-editor','intentions-editor','consent','usbConsent'].includes(row.image)
      || row.image.startsWith('menu') || row.image.startsWith('clockFormat') || row.image.startsWith('stats') || row.image.startsWith('touch') || ['theme','restored','updated','failed','reboot','diag','intentionsList','intentions','settings1','settings5','settings6','settingsUsb','datetime','settings7'].includes(row.image)
      || ['quick','quickBrightness','gallery','decade','peace','charging1','rosary','wallpaper','mercy','audio','auto','bell','mysteries','mystery','praying2','praying10','scheduledIntention'].includes(row.image)
      || /^praying(0|[3-9]|1[1-4])$/.test(row.image));
  const folder=amoled?'amoled175/':model.shape!=='round' && hardwareDependent ? model.shape+'/' : '';
  return 'screens/'+lang+'/'+folder+row.image+'.webp';
}

function el<K extends keyof HTMLElementTagNameMap>(tag:K,text?:string) {
  const node=document.createElement(tag);
  if(text) node.textContent=text;
  return node;
}

export function manual(root:HTMLElement) {
  const selector=document.querySelector<HTMLSelectElement>('#howto-language-control')!;
  const lang=language(selector.value);
  const t=words(lang);
  document.documentElement.lang=lang;
  selector.value=lang;
  selector.addEventListener('change',()=>{
    const url=new URL(location.href);
    if(document.documentElement.dataset.locale) {
      url.pathname=url.pathname.replace(/-[a-z]{2}\.html$/,'-'+selector.value+'.html');
      url.searchParams.delete('lang');
    } else url.searchParams.set('lang',selector.value);
    location.assign(url);
  });
  const dashboardOnly=root.hasAttribute('data-dashboard');
  const app=root.hasAttribute('data-companion');
  const first=app?'appStart':dashboardOnly?'overviewTitle':'intro';
  const heading=app?'Smart Rosary Companion · '+t('appGuide'):t(dashboardOnly?'dashboardHelp':'manual');
  document.title=heading+' · Smart Rosary';
  const hero=el('section');
  hero.className='manual-hero';
  hero.append(el('h1',heading),el('p',t(app?'appNote':dashboardOnly?'dashboardNote':'note')));
  const help=el('a',t('dashboardHelp')+' →');
  const appLink=el('a',app?'Android · APK / iOS · TestFlight ↗':t('appGuide')+' →');
  if(!dashboardOnly && !app)hero.append(help);
  hero.append(appLink);
  const controls=el('div');
  controls.className='manual-tools';
  const choice=el('select');
  choice.id='model';
  for(const model of models)choice.add(new Option(model.name.replace('ESP32-S3 Touch ','')+' · '+t(model.shape),model.id));
  const search=el('input');
  search.type='search';
  search.placeholder=t('search');
  const jump=el('select');
  function field(key:Message,input:HTMLElement){
    const label=el('label',t(key));
    label.append(input);
    return label;
  }
  const modelPicker = field('device',choice);
  modelPicker.className = 'sr-model';
  if(!app)root.before(modelPicker);
  controls.append(field('search',search),field('section',jump));
  const layout=el('div'),menu=el('nav'),content=el('div'),empty=el('p',t('nothing'));
  menu.setAttribute('aria-label',t('section'));
  empty.setAttribute('role','status');
  layout.className='manual-layout';
  layout.append(menu,content);
  const zoom=el('dialog'),close=el('button',t('close')),photo=el('img'),caption=el('h2');
  zoom.setAttribute('aria-label',t('enlarge'));
  close.onclick=()=>zoom.close();
  zoom.addEventListener('click',e=>{if(e.target===zoom)zoom.close();});
  const enlarged=el('span');
  enlarged.append(photo);
  const resize=el('button','＋');
  resize.type='button';
  resize.setAttribute('aria-label',t('enlarge'));
  resize.setAttribute('aria-pressed','false');
  resize.onclick=()=>{
    const full=zoom.classList.toggle('natural');
    resize.textContent=full?'−':'＋';
    resize.setAttribute('aria-pressed',String(full));
    enlarged.scrollTo(0,0);
  };
  zoom.append(close,resize,enlarged,caption);
  function openPreview(){
    zoom.classList.remove('natural');
    resize.hidden=!photo.classList.contains('web-shot');
    resize.textContent='＋';
    resize.setAttribute('aria-pressed','false');
    zoom.showModal();
    enlarged.scrollTo(0,0);
    zoom.scrollTo(0,0);
  }
  root.replaceChildren(hero,controls,layout,empty,zoom);

  let model:Model=currentModel();
  choice.value=model.id;
  const urlFor=(chapter:string)=>{
    const url=new URL(location.href);
    if(document.documentElement.dataset.locale===lang) url.searchParams.delete('lang');
    else url.searchParams.set('lang',lang);
    if(!app)url.searchParams.set('device',model.id);
    url.hash=chapter;
    return url;
  };
  function updateUrl(chapter:string) {
    if(location.protocol!=='file:') history.replaceState(null,'',urlFor(chapter));
  }
  const requestedChapter=location.hash;
  updateUrl(requestedChapter);
  const fold=(value:string)=>value.toLocaleLowerCase(lang).normalize('NFD').replace(/\p{Mark}/gu,'');
  function currentChapter() {
    if(location.hash==='#webmcp' || location.hash==='#webmcp-skill') return content.querySelector('#webmcp')?.closest('section')?.id || first;
    return location.hash.slice(1) || first;
  }
  function mark() {
    const id=currentChapter();
    for(const a of menu.querySelectorAll('a')){
      if(a.hash==='#'+id)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
    jump.value=id;
  }
  function display(){
    if (!app) {
      document.documentElement.dataset.shape=model.shape;
      document.documentElement.dataset.audio=String(model.audio);
    }
    const filter=fold(search.value.trim());
    menu.replaceChildren();
    content.replaceChildren();
    jump.replaceChildren();
    const suffix=document.documentElement.dataset.locale ? '-'+lang+'.html' : '.html';
    const url=new URL('dashboard'+suffix,location.href);
    url.search=urlFor('').search;
    help.href=url.href;
    const appUrl=new URL(app?'https://drlechk.github.io/smartrosary/app.html':'companion'+suffix,location.href);
    if(app || suffix==='.html')appUrl.searchParams.set('lang',app && (lang==='la'||lang==='it')?'en':lang);
    if(!app)appUrl.searchParams.set('device',model.id);
    appLink.href=appUrl.href;
    const sections=app?companionChapters(lang):dashboardOnly?dashboardChapters(lang,model):chapters(model,lang);
    for(const chapter of sections){
      const title=t(chapter.id);
      const items=chapter.items.filter(item=>fold([title,chapter.tutorial?.label,item.title,item.body].join(' ')).includes(filter));
      if(!items.length)continue;
      const link=el('a',title);
      link.href=urlFor(chapter.id).href;
      menu.append(link);
      jump.add(new Option(title,chapter.id));
      const section=el('section');
      section.id=chapter.id;
      section.append(el('h2',title));
      if(chapter.tutorial){
        const tutorial=el('a',chapter.tutorial.label+' →');
        tutorial.className='manual-tutorial';
        tutorial.href=chapter.tutorial.href;
        section.append(tutorial);
      }
      for(const row of items){
        const article=el('article');
        if(row.image==='webmcp-light')article.id='webmcp';
        const button=el('button');
        button.type='button';
        button.setAttribute('aria-label',t('enlarge')+' · '+row.title);
        const pic=el('img');
        const web=app || Boolean(row.link);
        pic.loading='lazy';
        if(app){
          pic.width=550;
          pic.height=1143;
          pic.dataset.view=row.image;
          pic.src=appImage(row.image,lang,document.documentElement.dataset.srTheme);
        } else if(row.image.startsWith('sd-browser-') || row.image==='tone-update-light' || row.image==='webmcp-light'){
          pic.dataset.sdShot=row.image;
          pic.src=cardBrowserImage(pic.dataset.sdShot);
        } else pic.src=screenshot(row,lang,model);
        pic.alt=row.title;
        pic.className=app?'app-shot':web?'web-shot':'display-shot '+model.shape;
        const frame=el('span');
        frame.className=web?'':'manual-frame '+model.shape;
        frameShot(frame,pic,web?undefined:model.shape);
        button.append(frame);
        button.onclick=()=>{
          enlarged.className=frame.className;
          frameShot(enlarged,photo,web?undefined:model.shape);
          photo.className=pic.className;
          if(app)photo.dataset.view=row.image;
          if(pic.dataset.sdShot)photo.dataset.sdShot=pic.dataset.sdShot;
          else delete photo.dataset.sdShot;
          photo.src=pic.src;
          photo.alt=pic.alt;
          caption.textContent=row.title;
          openPreview();
        };
        const description=el('div');
        description.append(el('h3',row.title));
        if (row.battery) {
          const video=el('a','1. '+row.battery.label+' ↗');
          video.href=row.battery.href;
          video.target='_blank';
          video.rel='noopener noreferrer';
          description.append(video);
        }
        if (row.battery && chapter.id==='installation') {
          const android=el('a',t('androidGuide')+' ↗');
          android.href='https://drlechk.github.io/smartrosary-web-installer/?setup=android&lang='+(lang==='la'?'en':lang);
          description.append(el('br'),android);
        }
        for(const [position,paragraph] of row.body.split('\n\n').entries()){
          if (position===0 && row.battery && chapter.id==='installation') {
            description.append(el('h4',paragraph));
            continue;
          }
          const tag = row.image==='webmcp-light' ? aiGuide[position]?.[0] : undefined;
          if (tag && paragraph.includes(chromeFlag)) {
            const [before,after='']=paragraph.split(chromeFlag);
            const note=el('p',before);
            note.append(el('code',chromeFlag),after);
            description.append(note);
            continue;
          }
          const section=el(tag ?? 'p',paragraph);
          description.append(section);
          const topic=tag && aiGuide[position]?.[1];
          if(topic==='webmcpSkill'){
            section.id='webmcp-skill';
            const logo=document.createElement('img');
            logo.src='../smartrosary-logo.svg';
            logo.alt='';
            logo.width=logo.height=28;
            logo.style.verticalAlign='middle';
            section.prepend(logo,' ');
          }
          if(topic==='webmcpSkillInfo'){
            const links=el('p');
            const archive=el('a','↓ smartrosary-webmcp.zip');
            archive.href='https://github.com/drlechk/smartrosary-mcp/releases/latest/download/smartrosary-webmcp.zip';
            archive.download='smartrosary-webmcp.zip';
            const view=el('a','SKILL.md ↗');
            view.href='https://github.com/drlechk/smartrosary-mcp/blob/main/skills/smartrosary-webmcp/SKILL.md';
            view.target='_blank';
            view.rel='noopener noreferrer';
            links.append(archive,' · ',view);
            description.append(links);
          }
          if(topic==='webmcpSkillBridge'){
            const bridge=el('a','Codex · smartrosary-mcp ↗');
            bridge.href='https://github.com/drlechk/smartrosary-mcp#optional-local-bridge-for-codex';
            bridge.target='_blank';
            bridge.rel='noopener noreferrer';
            const desktop=el('a','↓ smartrosary-codex.zip');
            desktop.href='https://github.com/drlechk/smartrosary-mcp/releases/latest/download/smartrosary-codex.zip';
            section.append(' ',desktop,' · ',bridge);
          }
          if(topic==='webmcpSkillCheck'){
            const sources=el('p');
            for(const [name,url] of [
              ['ChatGPT','https://help.openai.com/en/articles/20001066-skills-in-chatgpt'],
              ['Claude','https://support.claude.com/en/articles/12512180-use-skills-in-claude'],
              ['Codex','https://developers.openai.com/codex/skills/'],
              ['Google Gemini','https://support.google.com/gemini/answer/18977944'],
              ['Gemini CLI','https://geminicli.com/docs/cli/skills/']
            ] as const){
              const link=el('a',name+' ↗');
              link.href=url;
              link.target='_blank';
              link.rel='noopener noreferrer';
              if(sources.childNodes.length)sources.append(' · ');
              sources.append(link);
            }
            description.append(sources);
          }
          if(chapter.id!=='installation' || app || !['web-installer','install175'].includes(row.image)) continue;
          const index=position-(row.battery?1:0);
          if(index===0){
            const offer=el('p',t('skillOffer'));
            const setup=el('a',t('webmcp')+' ↗');
            setup.href='dashboard-'+lang+'.html#webmcp-skill';
            offer.append(' ',setup);
            description.append(offer);
          }
          const images = index===0 ? ['device-start','setup-routes'] :
            index===1 && model.shape!=='round' ? ['setup-model'] :
            index===3 && model.audio ? ['setup-tones','setup-audio'] :
            index===4 && model.shape==='portrait' ? ['setup-wallpapers'] :
            index===5 ? [model.audio ? 'setup-intentions' : 'setup-intentions-c3'] :
            index===6 ? (model.shape==='portrait' ? ['setup-review','usb-erase'] : ['usb-erase']) : [];
          for (const image of images) {
            const detail=el('img');
            detail.src='screens/'+lang+'/'+image+'.webp';
            detail.alt='';
            detail.loading='lazy';
            detail.className='web-shot';
            const preview=el('button');
            preview.type='button';
            preview.className='install-preview';
            const name=({
              'device-start':t('installer'), 'setup-routes':t('installation'), 'setup-model':t('device'),
              'setup-intentions':t('intentionsTitle'), 'setup-intentions-c3':t('intentionsTitle'), 'setup-wallpapers':t('wpTitle'),
              'setup-review':t('installer'), 'setup-tones':t('soundChoice'), 'setup-audio':t('listen'), 'usb-erase':t('installation')
            } as Record<string,string>)[image] || row.title;
            preview.setAttribute('aria-label',t('enlarge')+' · '+name);
            preview.title=t('enlarge');
            preview.append(detail);
            preview.onclick=()=>{
              enlarged.className='';
              frameShot(enlarged,photo,undefined);
              photo.className='web-shot';
              photo.src=detail.src;
              photo.alt=name;
              caption.textContent=name;
              openPreview();
            };
            description.append(preview);
          }
        }
        if(row.link){
          const a=el('a',t('open')+' ↗');
          const destination=new URL(row.link);
          destination.searchParams.set(row.image==='listen'?'ui':'lang',lang);
          a.href=destination.href;
          a.setAttribute('aria-label',t('open')+' · '+row.title);
          description.append(a);
        }
        if(row.action){
          const a=el('a',row.action.label+' ↗');
          const destination=new URL(row.action.href);
          destination.searchParams.set('lang',lang==='la'?'en':lang);
          a.href=destination.href;
          if(row.link) description.append(el('br'));
          description.append(a);
        }
        article.append(button,description);
        section.append(article);
      }
      content.append(section);
    }
    empty.hidden=content.childElementCount>0;
    if(!menu.querySelector('[href$="#'+CSS.escape(currentChapter())+'"]')){
      updateUrl(content.firstElementChild?.id || '');
    }
    mark();
  }
  function cardBrowserImage(image='sd-browser-light'){
    const mode=document.documentElement.dataset.srTheme==='dark'?'dark':'light';
    return 'screens/'+lang+'/'+image.replace(/-light$/, '-'+mode)+'.webp';
  }
  document.addEventListener('sr-theme',()=>{
    for(const pic of root.querySelectorAll<HTMLImageElement>('img[data-sd-shot]'))pic.src=cardBrowserImage(pic.dataset.sdShot);
  });
  if(app)document.addEventListener('sr-theme',()=>{
    for(const pic of root.querySelectorAll<HTMLImageElement>('img[data-view]')){
      pic.src=appImage(pic.dataset.view!,lang,document.documentElement.dataset.srTheme);
    }
  });
  choice.onchange=()=>{
    model=models.find(m=>m.id===choice.value)!;
    updateUrl(location.hash);
    choice.dispatchEvent(new Event('modelchange',{bubbles:true}));
    display();
  };
  search.addEventListener('input',display);
  jump.addEventListener('change',()=>{location.hash=jump.value;});
  addEventListener('hashchange',mark);
  display();
  if(requestedChapter) requestAnimationFrame(()=>document.getElementById(requestedChapter.slice(1))?.scrollIntoView());
}
