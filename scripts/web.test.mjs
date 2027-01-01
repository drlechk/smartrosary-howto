import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { Script } from 'node:vm';

test('Skill and desktop downloads point to the latest MCP release', () => {
  assert.ok(!existsSync('dist/howto/skills'));
  const script=readFileSync('dist/design/site.js','utf8');
  for(const name of ['smartrosary-webmcp.zip','smartrosary-codex.zip']) {
    assert.ok(script.includes('https://github.com/drlechk/smartrosary-mcp/releases/latest/download/'+name));
  }
});

test('release includes the theme, license, local dependencies and all entry points', () => {
  new Script(readFileSync('dist/design/site.js','utf8'));
  for (const name of ['LICENSE','README-LICENSES.md','design/base.css']) assert.ok(existsSync('dist/'+name),name);
  for (const name of ["howto/010_onoff.html", "howto/011_charging.html", "howto/020_nav.html", "howto/030_praying.html", "howto/guide.html", "howto/dashboard.html", "howto/companion.html"]) {
    const file = join('dist',name);
    const html = readFileSync(file,'utf8');
    assert.match(html,/design\/site\.js/);
    assert.match(html,/id="sr-mode"/);
    assert.ok(html.includes('sr-home" href="https://drlechk.github.io/smartrosary/" aria-label="Smart Rosary"'),name);
    assert.match(html,/id="manual-link"/);
    assert.match(html,/id="tutorials"/);
    for(const [,url] of html.matchAll(/<(?:script|img|link)\b[^>]*?\s(?:src|href)="([^"]+)"/g)) {
      if (/^(?:https?:|data:|\/\/|#|\$)/.test(url)) continue;
      const path = normalize(join(dirname(file),url.split('?')[0]));
      assert.ok(path.startsWith('dist/') && existsSync(path),path);
    }
  }
});

import { build } from 'esbuild';
import { runInNewContext } from 'node:vm';

async function themeHarness({ systemDark = false, saved, blocked = false } = {}) {
  const bundle = await build({
    entryPoints: ['src/theme.ts'], write: false, format: 'iife', globalName: 'theme'
  });
  const button = new EventTarget();
  button.setAttribute = (name, value) => { button[name] = value; };
  const preference = new EventTarget();
  preference.matches = systemDark;
  const root = { lang: 'de-DE', dataset: {}, classList: { toggle() {} } };
  let render;
  const context = {
    document: {
      documentElement: root, body: { classList: root.classList },
      querySelector: id => id === '#sr-mode' ? button : null, dispatchEvent() {}
    },
    matchMedia: () => preference, CustomEvent,
    MutationObserver: class {
      constructor(fn) { render = fn; }
      observe() {}
    },
    localStorage: {
      getItem() { if (blocked) throw Error('blocked'); return saved; },
      setItem(key, value) { if (blocked) throw Error('blocked'); saved = value; }
    }
  };
  runInNewContext(bundle.outputFiles[0].text, context);
  context.theme.enableTheme();
  return { button, preference, root, render, saved: () => saved };
}

test('system changes apply until the user chooses a theme, even with storage blocked', async () => {
  const { root, button, preference } = await themeHarness({ blocked: true });
  assert.equal(root.dataset.srTheme, 'light');
  preference.matches = true;
  preference.dispatchEvent(new Event('change'));
  assert.equal(root.dataset.srTheme, 'dark');
  button.dispatchEvent(new Event('click'));
  preference.dispatchEvent(new Event('change'));
  assert.equal(root.dataset.srTheme, 'light');
});

test('saved choice wins over system settings and translated labels track the next action', async () => {
  const { root, button, render, saved } = await themeHarness({ saved: 'dark' });
  assert.equal(button['aria-label'], 'Heller Modus');
  button.dispatchEvent(new Event('click'));
  assert.equal(saved(), 'light');
  assert.equal(button.title, 'Dunkler Modus');
  const translations = new Set();
  for (const lang of ['en','pl','de','fr','pt','it','la','es']) {
    root.lang = lang;
    render();
    translations.add(button['aria-label']);
    assert.equal(button.title, button['aria-label']);
  }
  assert.equal(translations.size, 8);
  root.lang = 'unknown';
  render();
  assert.equal(button.title, 'Dark mode');
});

test('a shared language takes priority over a saved choice and browser defaults',async()=>{
  const bundle=await build({entryPoints:['src/manual-text.ts'],bundle:true,write:false,format:'iife',globalName:'text'});
  const {preferredLanguage}=runInNewContext(bundle.outputFiles[0].text+'\ntext',{});
  assert.equal(preferredLanguage('pl','de','en-US'),'pl');
  assert.equal(preferredLanguage(null,'de','en-US'),'de');
  assert.equal(preferredLanguage('unknown',null,'fr-CA'),'fr');
  assert.equal(preferredLanguage(null,null,'xx'),'en');
});

test('all supported models have translated steps and screenshots', async () => {
  const bundle = await build({entryPoints:['src/manual.ts'],bundle:true,write:false,format:'iife',globalName:'manual'});
  const ctx = {window:{}};
  const textBundle = await build({entryPoints:['src/manual-text.ts'],bundle:true,write:false,format:'iife',globalName:'manualText'});
  runInNewContext(textBundle.outputFiles[0].text,ctx);
  runInNewContext(readFileSync('howto/howto-i18n.js','utf8'),ctx);
  runInNewContext(bundle.outputFiles[0].text,ctx);
  for (const lang of ['pl','en','de','fr','pt','it','es','la']) {
    runInNewContext(readFileSync('howto/lang/'+lang+'.js','utf8'),ctx);
    const turn = ctx.window.SmartRosaryHowtoI18n.getTutorial('onoff',lang).tutorial.rotation;
    assert.equal(ctx.window.SmartRosaryHowtoI18n.getTutorial('charging',lang).tutorial.rotation, undefined);
    assert.match(turn.title, /180/);
    assert.match(turn.body, /Auto/);
    const fixture={window:{registerNvsEditorFixture: f=>{fixture.copy=f.state.entries;}}};
    runInNewContext(readFileSync('lang/'+lang+'.js','utf8'),fixture);
    const deviceLabel=key=>fixture.copy.find(entry=>entry.key===key).value;
    assert.equal(ctx.manual.models.length,4);
    for(const model of ctx.manual.models){
      const help = ctx.manual.dashboardChapters(lang, model);
      assert.equal(help.map(c=>c.id).join(','),'overviewTitle,historyTitle,avgTitle,intentionsTitle,wpTitle,filesTitle,rcTitle,settingsTitle');
      for(const row of help.flatMap(c=>c.items)){
        assert.ok(row.title && row.body,lang+' '+row.image);
        if(row.image==='consent' || row.image==='usbConsent'){
          assert.ok(row.body.includes(deviceLabel('l017')),lang);
          const data=readFileSync('dist/howto/'+ctx.manual.screenshot(row,lang,model));
          assert.equal(data.toString('ascii',12,16),'VP8L');
          const size=data.readUInt32LE(21);
          assert.equal([1+(size&16383),1+((size>>>14)&16383)].join(' × '),model.size);
        }
        if(row.link) assert.ok(row.link.startsWith('https://drlechk.github.io/smartrosary-dashboard/#'));
        assert.ok(existsSync('dist/howto/'+ctx.manual.screenshot(row,lang,model)),lang+' '+row.image);
      }
      const chapters = ctx.manual.chapters(model,lang);
      for(const book of [help,chapters]){
        const webmcp=book.flatMap(chapter=>chapter.items).filter(row=>row.image==='webmcp-light');
        assert.equal(webmcp.length,1);
        assert.match(webmcp[0].link,/#settingsTitle$/);
        for(const term of ['WebMCP','ChatGPT','Claude','Gemini','SD','31','2027','II','SKILL.md','Codex CLI','Google Gemini','smartrosary_pair','Gemini CLI','/skills'])
          assert.ok(webmcp[0].body.includes(term),lang+' '+term);
        assert.doesNotMatch(webmcp[0].body,/JSON/);
        assert.equal(webmcp[0].body.split('\n\n').length,24);
        assert.match(webmcp[0].body.split('\n\n')[0],/Chrome.*chrome:\/\/flags\/#enable-webmcp-testing.*Enabled.*Chrome/);
        for(const theme of ['dark','light'])assert.ok(existsSync('dist/howto/screens/'+lang+'/webmcp-'+theme+'.webp'));
        const rows=book.flatMap(chapter=>chapter.items).filter(row=>row.image==='usbConsent');
        assert.equal(rows.length,model.id==='esp32-c3-01'?0:1);
        for(const row of rows){
          assert.match(row.title,/USB/);
          assert.ok(row.body.includes(deviceLabel('l017')));
        }
      }
      const roller=chapters.find(c=>c.id==='nav').items.find(row=>row.image==='mysteries');
      assert.ok(roller.body.includes(deviceLabel('mS').split('\n').at(-1)+' (Auto)'),lang+' '+model.id);
      const first = chapters.find(c=>c.id==='rosary').items.find(row=>row.image==='praying2');
      const detail = chapters.find(c=>c.id==='nav').items.find(row=>row.image==='mystery');
      assert.equal(first.body,detail.body,lang+' '+model.id);
      assert.match(detail.body,/I.*V/);
      if(lang==='de' && model.shape!=='round'){
        assert.match(detail.body,/zweimal nach links/);
        assert.doesNotMatch(detail.body,/Pfeil/);
      }
      const preview=chapters.find(c=>c.id==='intent').items.find(row=>row.image==='scheduledIntention');
      assert.equal(preview.title,deviceLabel('mS').split('\n').at(-1)+' (Auto)');
      const text=ctx.manualText.words(lang);
      const round=model.shape==='round';
      assert.equal(detail.body,text(round?'startAtRound':'startAt'));
      assert.ok(preview.body.includes(text('intentionPreview')));
      const chaplet=chapters.find(c=>c.id==='peace').items.find(row=>row.image==='praying10');
      assert.ok(chaplet.body.includes(text(round?'chapletTiles':'chapletSwipe')));
      assert.ok(preview.body.includes(deviceLabel('l100')) && preview.body.includes(deviceLabel('l101')));
      for(const image of ['touch','reboot','consent','mysteries','mystery','praying2','praying10','scheduledIntention','statsHistory','statsDurations','statsTotals','statsSets','statsParts','menu','menuStats','menuStatsEnd','menuSettings','menuSettingsMid','menuSettingsEnd','datetime','clockFormat','clockFormat1','clockFormat2','clockFormat3','menuDisplay','menuPower','intentions','intentionsList']){
        const folder=model.shape==='round'?(model.audio?'amoled175/':''):model.shape+'/';
        const path=ctx.manual.screenshot({image},lang,model);
        assert.equal(path,'screens/'+lang+'/'+folder+image+'.webp');
        assert.ok(existsSync('dist/howto/'+path));
      }
      const intro=chapters.find(c=>c.id==='intro');
      assert.deepEqual(Array.from(intro.items,row=>row.image),['power-off','splash','charging1']);
      assert.equal(intro.tutorial.href,'010_onoff.html?lang='+lang+'&device='+model.id);
      assert.ok(intro.tutorial.label);
      if(lang==='de') assert.match(intro.tutorial.label,/Animiertes Tutorial „Erste Schritte“/);
      const power=intro.items[0].body;
      assert.equal(power.includes('USB-C'),model.shape!=='round');
      if(lang==='de' && model.shape==='portrait') assert.match(power,/rechts unter dem USB-C-Anschluss/);
      if(lang==='de' && model.shape==='landscape') assert.match(power,/Oberkante rechts neben dem USB-C-Anschluss/);
      assert.equal(chapters.some(c=>c.id==='voice'),model.audio);
      const muted=chapters.flatMap(c=>c.items).find(row=>row.image==='muted');
      assert.equal(Boolean(muted),model.shape!=='round');
      if(muted) assert.notEqual(ctx.manual.screenshot(muted,lang,model),ctx.manual.screenshot({image:'rosary'},lang,model));
      for(const image of ['quick','quickBrightness','gallery','rosary','mercy','charging1','wallpaper','praying0','praying14','audio','auto','bell']){
        const path=ctx.manual.screenshot({image},lang,model);
        assert.equal(path.includes('/amoled175/'),model.audio && model.shape==='round');
      }
      const settings=chapters.find(c=>c.id==='settings').items;
      const images=Array.from(settings,row=>row.image);
      assert.deepEqual(images.slice(0,2),['menuSettings','menuDisplay']);
      assert.equal(images.includes('diag'),model.audio);
      const nav=chapters.find(c=>c.id==='nav').items;
      const navImages=nav.map(row=>row.image);
      for(const image of ['quick','quickBrightness','gallery']){
        const row=nav.find(item=>item.image===image);
        assert.ok(row && !row.link, image+' should use the device frame');
        const folder=round ? model.audio?'amoled175/':'' : model.shape+'/';
        const src=ctx.manual.screenshot(row,lang,model);
        assert.equal(src,'screens/'+lang+'/'+folder+image+'.webp');
        assert.ok(existsSync('dist/howto/'+src));
      }
      for(const image of ['wifiOff','sd'])assert.equal(navImages.includes(image),!round);
      for(const image of ['diag','wifiOff','sd']){
        if(images.includes(image)||navImages.includes(image))assert.ok(existsSync('dist/howto/'+ctx.manual.screenshot({image},lang,model)));
      }
      assert.deepEqual(images.filter(key=>key!=='diag').slice(-12),['menuPower','settings1','settings6','settingsUsb','datetime','clockFormat','menuSettingsExpiry','touch','touchPoint','touchCheck','touchSave','settings7']);
      assert.equal(images.includes('menuSound'),model.audio);
      assert.equal(images.includes('theme'),model.audio);
      assert.equal(chapters.some(c=>c.id==='sdGuide'),!round);
      const cardBackup=chapters.find(c=>c.id==='sdGuide')?.items.find(i=>i.image==='sdBackup');
      assert.equal(!!cardBackup,!round);
      const backupProgress=chapters.find(c=>c.id==='sdGuide')?.items.find(i=>i.image==='sdBackupProgress');
      assert.equal(!!backupProgress,!round);
      if(backupProgress)assert.ok(existsSync('dist/howto/'+ctx.manual.screenshot(backupProgress,lang,model)));
      for(const mode of ['light','dark'])assert.ok(existsSync('dist/howto/screens/'+lang+'/sd-browser-backups-'+mode+'.webp'));
      if(cardBackup)assert.match(cardBackup.body,/Rosary\/Backups/);
      if(model.audio)assert.match(settings.find(i=>i.image==='diag').body,/20.*70/);
      for(const mode of ['light','dark'])assert.ok(existsSync('dist/howto/screens/'+lang+'/sd-browser-'+mode+'.webp'));
      assert.ok(settings.every(row=>!/[0-9]+\/(8|10)/.test(row.title)));
      const usb=settings.find(row=>row.image==='settingsUsb');
      assert.ok(usb.body.includes('USB'));
      assert.ok(existsSync('dist/howto/'+ctx.manual.screenshot(usb,lang,model)));
      const feedback=settings[images.indexOf('menuPower')-1];
      assert.deepEqual(Array.from(chapters.find(c=>c.id==='intent').items.slice(0,2),r=>r.image),['intentionsList','intentions']);
      assert.equal(chapters.find(c=>c.id==='stats').items[0].image,'menuStats');
      assert.equal(feedback.image,model.audio?'bell':'vibrationOff');
      if(!model.audio){
        assert.match(feedback.body,/2\.17/);
        for(const key of ['menuVibrationOff','vibrationOff'])assert.ok(existsSync('dist/howto/screens/'+lang+'/'+key+'.webp'));
      }
      if(model.audio){
        const [speech,playback]=chapters.find(c=>c.id==='voice').items;
        assert.equal(speech.title,deviceLabel('l059'));
        assert.equal(playback.title,deviceLabel('l061'));
      }
      const setup=chapters.find(c=>c.id==='installation').items[0];
      for (const image of ['device-start','setup-routes','setup-tones','setup-audio','setup-wallpapers','setup-intentions','setup-intentions-c3','setup-model','setup-review','usb-erase']) {
        assert.ok(existsSync('dist/howto/screens/'+lang+'/'+image+'.webp'));
      }
      const appRoute=chapters.find(c=>c.id==='installation').items.find(i=>i.image==='setup-android');
      assert.equal(!!appRoute,!round);
      if(appRoute) {
        assert.match(appRoute.link,/setup=android/);
        assert.match(appRoute.body,/OTG/);
      }
      assert.ok(setup.link.includes('device='+model.id+'#installation'));
      for (const token of ['USB JTAG/serial debug unit','COM3','cu.usbmodem','/dev/ttyACM0','/dev/ttyUSB0']){
        assert.ok(setup.body.includes(token),lang+' '+token);
      }
      assert.equal(setup.body.includes('OmniVoice'),model.audio);
      assert.equal(!!setup.action,model.audio);
      const tones=chapters.flatMap(c=>c.items).find(row=>row.image==='tone-update-light');
      assert.equal(!!tones,model.audio);
      if(tones) {
        assert.match(tones.body,/2\.04/);
        assert.ok(existsSync('dist/howto/screens/'+lang+'/tone-update-dark.webp'));
      }
      assert.equal(!!setup.battery,model.shape!=='round');
      if(setup.battery) assert.match(setup.battery.href,/QyjqcGFo9sU$/);
      if(model.audio){
        const voice=chapters.find(c=>c.id==='voice').items[0];
        assert.equal(voice.action.href,setup.action.href);
        assert.ok(voice.action.href.endsWith('device='+model.id+'#otaAudioBox'));
        assert.ok(voice.action.label && voice.body.includes('Bluetooth'));
        if(lang==='de') assert.match(voice.body,/Deutsch.*Latein/);
      }
      assert.ok(!setup.body.includes('1.8-EN'));
      if (model.shape!=='round') assert.match(setup.body,/V2/);
      if(tones)assert.match(tones.body,/OK →/);
      const clock=chapters.find(c=>c.id==='clock').items;
      const settingsLabels=deviceLabel('l103').split('\n');
      assert.ok(clock[1].body.includes(settingsLabels[3]));
      assert.equal(clock[2].image,'clockFormat');
      assert.equal(clock[2].title,settingsLabels[5]);
      assert.ok(clock[2].body.includes(settingsLabels[5]));
      for(const choice of ['12 h','24 h','31.12.','12/31'])assert.ok(clock[2].body.includes(choice));
      assert.equal(new Set(chapters.map(c=>c.id)).size,chapters.length);
      const legend = ctx.window.SmartRosaryHowtoI18n.dictionaries[lang].tutorials.nav.legendHint;
      assert.match(legend,/\b1\b.*\b2\b/);
      const stats = chapters.find(c=>c.id==='stats').items;
      assert.deepEqual(Array.from(stats.filter(row=>row.body.includes(legend)),row=>row.image),['statsHistory','statsSets']);
      for(const {items} of chapters) {
        assert.ok(items.length);
        for(const row of items) {
          if(['history-editor','entryOptions','intentions-editor'].includes(row.image)){
            const anchor = row.image === 'intentions-editor' ? 'intentionsEditorTitle' : 'historyEditorTitle';
            assert.equal(row.link, 'https://drlechk.github.io/smartrosary-dashboard/#'+anchor);
          }
          assert.ok(row.title && row.body,lang+' '+row.image);
          const path = 'dist/howto/'+ctx.manual.screenshot(row,lang,model);
          if(['overviewTitle','settingsTitle','wpTitle','avgTitle','historyTitle','intentionsTitle','rcTitle','prayer-wallpapers','wallpaper-search','history-editor','intentions-editor'].includes(row.image)){
            assert.equal(path.includes('/amoled175/'),model.audio && model.shape==='round');
          }
          if(['rosary','audio','auto','bell','intentions-editor','history-editor'].includes(row.image)){
            assert.equal(path.includes('/'+model.shape+'/'),model.shape!=='round');
          }
          if(row.image==='power-off'){
            assert.equal(path,'dist/howto/screens/power-off.svg');
            assert.match(readFileSync(path,'utf8'), /<rect width="100%" height="100%" fill="#000"/);
            continue;
          }
          if(row.image==='splash'){
            const folder=model.shape==='round'?(model.audio?'':'c3/'):model.shape+'/';
            assert.equal(path,'dist/howto/../bg/'+folder+'splash.png');
            const image=readFileSync(path);
            assert.equal(image.toString('ascii',1,4),'PNG');
            assert.equal(image.readUInt32BE(16)+' × '+image.readUInt32BE(20),model.size);
            continue;
          }
          assert.ok(path.startsWith('dist/howto/screens/'+lang+'/'),path);
          assert.equal(readFileSync(path).toString('ascii',8,12),'WEBP',path);
        }
      }
    }
  }
});

test('profile selection starts in portrait and respects explicit device links', async () => {
  const { buildSync } = await import('esbuild');
  const src = buildSync({entryPoints:['src/profiles.ts'],bundle:true,format:'iife',globalName:'profiles',write:false}).outputFiles[0].text;
  const context = {URLSearchParams,location:{search:''},localStorage:{getItem(){return 'esp32-c3-01'}}};
  const profiles = new (await import("node:vm")).Script(src+';profiles').runInNewContext(context);
  assert.equal(profiles.currentModel().shape,'portrait');
  context.location.search='?device=esp32-c3-01';
  assert.equal(profiles.currentModel().audio,false);
  context.location.search='?device=esp32-s3-touch-amoled-1-8-landscape';
  assert.equal(profiles.currentModel().shape,'landscape');
  assert.equal(profiles.currentModel().audio,true);
  context.localStorage=null;
  context.location.search='';
  assert.equal(profiles.currentModel().shape,'portrait');

});

test('rectangular previews keep the native resolution of each wallpaper', () => {
  for (const [shape, width, height] of [['portrait',368,448], ['landscape',448,368]]) {
    for (const name of ['pmkdus','czestochowa','fatima','guadalupe','jezus','medjugorje','joyful','luminous','sorrowful','glorious']) {
      const file = 'dist/bg/'+shape+'/'+name+'.png';
      const png = readFileSync(file);
      assert.equal(png.toString('ascii', 12, 16), 'IHDR', file);
      assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [width,height], file);
    }
  }
});

test('step cards reserve every translation but expose only the current instructions',async () => {
  const bundle=await build({entryPoints:['src/step-cards.ts'],bundle:true,format:'iife',globalName:'cards',write:false});
  const document={createElement:()=>({
    children:[], append(...nodes){this.children.push(...nodes)},
    replaceChildren(...nodes){this.children=nodes},
    setAttribute(name,value){this[name]=value}, removeAttribute(name){delete this[name]}
  })};
  const {stepCards}=runInNewContext(bundle.outputFiles[0].text+';cards',{document});
  const container=document.createElement('div');
  const steps=[{title:'Start',body:'Short'},{title:'Continue',body:'Longer description'}];
  const show=stepCards(container,steps);
  const original=[...container.children];
  for(const index of [0,1,1,0]){
    show(index);
    assert.equal(container.children.length,2);
    container.children.forEach((card,i)=>{
      assert.equal(card,original[i]);
      assert.equal(card['aria-hidden'],i===index?undefined:'true');
      assert.equal(card.children[0].id,i===index?'howto-step-title':undefined);
      assert.equal(card.children[1].id,i===index?'howto-step-body':undefined);
      assert.equal(card.children[1].textContent,steps[i].body);
    });
  }
  stepCards(container,[{title:'Neuer Schritt',body:'Neue Anleitung'}])(0);
  assert.equal(container.children.length,1);
  assert.equal(container.children[0].children[1].textContent,'Neue Anleitung');
});

test('callouts avoid the USB cable and approach the lower side key from outside the case', async () => {
  const { buildSync } = await import('esbuild');
  const src = buildSync({entryPoints:['src/connectors.ts'],bundle:true,format:'iife',globalName:'connectors',write:false}).outputFiles[0].text;
  const {calloutPath} = new Script(src+';connectors').runInNewContext({document:{querySelector:()=>null}});
  const desktop = {left:840,right:1200,top:290,bottom:510};
  const phone = {left:20,right:370,top:170,bottom:350};
  const device = {left:80,top:400,width:220};
  const battery = {left:180,top:420,right:200,width:20,height:10};
  const project = (x,y)=>({x,y});
  const route = (box,shape,end=battery)=>calloutPath(box,device,end,shape,'battery',project);
  const leftPlug={left:10,right:60,top:480,width:50,height:40};
  assert.equal(calloutPath(desktop,device,leftPlug,'round','plug',project),'M840 364 H35 V476');
  assert.equal(calloutPath(phone,device,leftPlug,'round','plug',project),'M88 350 V500 H64');
  const leftCard={left:20,right:340,top:304,bottom:504};
  const rightDevice={left:420,top:400,width:240};
  const plug={left:700,top:520,right:760,width:60,height:40};
  const indicator={left:520,top:425,right:540,width:20,height:10};
  assert.equal(calloutPath(leftCard,rightDevice,plug,'portrait','plug',project),'M340 368 H730 V516');
  assert.equal(calloutPath(leftCard,rightDevice,indicator,'portrait','battery',project),'M340 430 H516');
  assert.equal(route(desktop,'portrait'),'M840 425 H204');
  assert.equal(route(phone,'portrait'),'M190 350 V416');
  // Do not run along the USB lead or through the crown on a phone.
  for(const shape of ['landscape','round']){
    assert.equal(route(phone,shape),'M228 350 V425 H204');
  }
  const corner = {...battery,top:292};
  assert.equal(route(desktop,'portrait',corner),'M840 400 H190 V306');
  const topKey = {...battery,top:405};
  assert.equal(calloutPath(desktop,device,topKey,'landscape','key',project),'M840 354 H190 V401');
  const narrow={left:20,right:320,top:100,bottom:230};
  const sideKey={left:289,right:299,top:590,width:10,height:22};
  assert.equal(calloutPath(narrow,device,sideKey,'portrait','key',project),'M276.5 230 V315 H316 V601 H303');
  assert.equal(calloutPath(phone,device,sideKey,'portrait','key',project),'M316 350 V601 H303');
  assert.equal(calloutPath(desktop,device,sideKey,'portrait','key',project),'M840 462 H569.5 V601 H303');
  for(const shape of ['round','portrait','landscape']){
    for(const box of [desktop,phone]){
      for(const top of [260,295,425,512]){
        const d=route(box,shape,{...battery,top});
        assert.match(d,/^M[\d.]+ [\d.]+( [VH][\d.]+){1,2}$/);
      }
    }
  }
});

test('tutorials start with the Fatima wallpaper and share the case with the manual', () => {
  for (const name of ['010_onoff','011_charging','020_nav','030_praying']) {
    const page=readFileSync('dist/howto/'+name+'.html','utf8');
    if(name==='030_praying'){
      assert.match(page,/backgroundControl.value = presets\[step.mysterySet\]/);
      assert.ok(page.includes('"jezus", "medjugorje"'));
      assert.ok(page.includes('value="medjugorje"'));
      continue;
    }
    assert.match(page,name==='020_nav'  ? /const wallpapers = \["fatima"/ : /backgroundControl.value = "fatima"/);
  }
  assert.match(readFileSync('dist/howto/guide.html','utf8'),/design\/device.css/);
  assert.match(readFileSync('dist/styles.css','utf8'),/design\/device.css/);
});

test('the redirect, lessons and guides choose the saved or system theme before loading stylesheets', () => {
  for (const file of ['index.html', ...['010_onoff','011_charging','020_nav','030_praying','guide','dashboard','companion'].map(name=>'howto/'+name+'.html')]) {
    const html = readFileSync('dist/'+file, 'utf8');
    const init = html.match(/<script>([\s\S]*?)<\/script>/)[1];
    assert.ok(html.indexOf(init)<html.indexOf(file==='index.html'?'location.replace':'rel="stylesheet"'));
    assert.doesNotMatch(html,/fonts\.googleapis/);
    for(const [saved,system,expected] of [['light',true,'light'],['dark',false,'dark'],['invalid',true,'dark'],[null,false,'light'],['blocked',true,'dark']]){
      const root={dataset:{}};
      runInNewContext(init,{document:{documentElement:root},matchMedia:()=>({matches:system}),
        localStorage:{getItem:key=>{assert.equal(key,'dashboard-theme');if(saved==='blocked')throw Error();return saved;}}});
      assert.equal(root.dataset.srTheme,expected,file);
    }
  }
});

test('the app guide includes localized instructions and both themes for every screen', async () => {
  const bundle=await build({entryPoints:['src/companion.ts'],bundle:true,write:false,format:'iife',globalName:'guide'});
  const ctx={};
  runInNewContext(bundle.outputFiles[0].text,ctx);
  for(const lang of ['en','pl','de','fr','pt','it','es','la']){
    const chapters=ctx.guide.companionChapters(lang);
    assert.equal(new Set(chapters.map(c=>c.id)).size,10);
    const rows=chapters.flatMap(c=>c.items);
    assert.equal(rows.length,29);
    assert.match(rows.find(row=>row.image==='firmware').title,/USB/);
    for(const name of ['usb-connect','usb-switch','usb-board','usb-confirm']){
      assert.match(rows.find(row=>row.image===name).title,/Android/);
    }
    assert.ok(rows.some(row=>row.image==='downloads' && row.body.length>100));
    assert.ok(rows.some(row=>row.image==='intention-schedule' && row.body.includes('2.09')));
    assert.ok(rows.some(row=>row.image==='files'));
    const updates=rows.find(row=>row.image==='updates').body;
    for(const text of ['2.04','SD',lang==='de'?'WLAN':'Wi-Fi'])assert.ok(updates.includes(text),lang+' '+text);
    assert.match(rows.find(row=>row.image==='mystery-pack').body,/2\.01/);
    assert.doesNotMatch(rows.find(row=>row.image==='connection').body,/PIN/);
    assert.match(rows.find(row=>row.image==='connection').body,/rosary-0abc/);
    assert.match(rows.find(row=>row.image==='card').body,/SD/);
    assert.ok(rows.some(row=>row.image==='photo'));
    for(const name of ['paired','sources','combined']) assert.ok(rows.some(row=>row.image===name));
    assert.ok(rows.some(row=>row.image==='installed'));
    assert.ok(!rows.some(row=>row.image==='wallpaper-package'));
    assert.match(rows.find(row=>row.image==='wallpaper').body,/USB/);
    for(const row of rows){
      assert.ok(row.title && row.body.length>70);
      for(const mode of ['light','dark']){
        const path=ctx.guide.appImage(row.image,lang,mode);
        assert.equal(path,'companion/'+(lang==='la'?'en':lang)+'-'+mode+'-'+row.image+'.webp');
        assert.equal(readFileSync('dist/howto/'+path).toString('ascii',8,12),'WEBP');
      }
    }
  }
});

test('inactive prayer beads have opaque fills', () => {
  const css = readFileSync('dist/styles.css','utf8');
  for(const color of ['blue','red']) {
    assert.match(css,new RegExp('[.]bead--'+color+' [{]\\s*--rest: #[0-9a-f]{6};'));
  }
});

test('the Marian splash is independent of the selected wallpaper', () => {
  for(const folder of ['', 'portrait/', 'landscape/']) {
    assert.ok(existsSync('dist/bg/'+folder+'splash.png'));
  }
  for(const lesson of ['010_onoff','011_charging']) {
    const page=readFileSync('dist/howto/'+lesson+'.html','utf8');
    assert.match(page,/device--booting/);
    assert.doesNotMatch(page,/step.booting \? 100/);
  }
});

test('lessons and the wallpaper slider agree on the preview brightness', () => {
  for (const page of ['010_onoff', '011_charging', '030_praying']) {
    const html = readFileSync('dist/howto/' + page + '.html', 'utf8');
    assert.match(html, /id="background-opacity-control"[^>]+value="60"/);
    assert.match(html, /id="background-opacity-output">60%/);
  }
  const nav = readFileSync('dist/howto/020_nav.html', 'utf8');
  assert.match(nav, /--wallpaper-opacity: 0\.6"/);
  assert.match(nav, /id="nav-settings4-value">60%/);
});

test('all manuals have static text, a canonical URL and reciprocal language links',()=>{
  const sitemap=readFileSync('dist/sitemap.xml','utf8');
  const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
  assert.equal(new Set(urls).size,31);
  for (const [,entry] of sitemap.matchAll(/<url>(.*?)<\/url>/gs)) {
    const dates = [...entry.matchAll(/<lastmod>(.*?)<\/lastmod>/g)];
    assert.equal(dates.length, 1);
    const date = dates[0][1];
    assert.equal(new Date(date).toISOString().slice(0,10), date);
    assert.ok(Date.parse(date) <= Date.now());
  }
  for(const url of urls){
    const file=url.split('/').pop();
    const html=readFileSync('dist/howto/'+file,'utf8');
    assert.match(html,/<title>[^<]+<\/title>/);
    assert.match(html,/<meta name="description" content="[^"]+">/);
    assert.ok(html.includes('rel="canonical" href="'+url+'"'));
    if(!/^\d/.test(file)){
      assert.ok(html.includes('<article class="manual-static">'));
      assert.ok((html.match(/<h3>/g)||[]).length>10);
      assert.equal((html.match(/hreflang=/g)||[]).length,9);
      for(const [,link] of html.matchAll(/hreflang="[^"]+" href="([^"]+)"/g))assert.ok(urls.includes(link));
    }
  }
});
