import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { Script } from 'node:vm';

test('release includes the theme, license, local dependencies and all entry points', () => {
  new Script(readFileSync('dist/design/site.js','utf8'));
  for (const name of ['LICENSE','README-LICENSES.md','design/base.css']) assert.ok(existsSync('dist/'+name),name);
  for (const name of ["howto/010_onoff.html", "howto/011_charging.html", "howto/020_nav.html", "howto/030_praying.html", "howto/guide.html"]) {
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

test('all supported models have translated steps and screenshots', async () => {
  const bundle = await build({entryPoints:['src/manual.ts'],bundle:true,write:false,format:'iife',globalName:'manual'});
  const ctx = {window:{}};
  runInNewContext(readFileSync('howto/howto-i18n.js','utf8'),ctx);
  runInNewContext(bundle.outputFiles[0].text,ctx);
  for (const lang of ['en','pl','de','fr','pt','it','es','la']) {
    runInNewContext(readFileSync('howto/lang/'+lang+'.js','utf8'),ctx);
    assert.equal(ctx.manual.models.length,4);
    for(const model of ctx.manual.models){
      const chapters = ctx.manual.chapters(model,lang);
      assert.equal(chapters.some(c=>c.id==='voice'),model.audio);
      const setup=chapters.find(c=>c.id==='installation').items[0];
      assert.ok(setup.link.includes('device='+model.id+'#installation'));
      assert.equal(setup.body.includes('OmniVoice'),model.audio);
      assert.ok(chapters.find(c=>c.id==='clock').items[1].body.includes('4/8'));
      assert.equal(new Set(chapters.map(c=>c.id)).size,chapters.length);
      for(const {items} of chapters) {
        assert.ok(items.length);
        for(const row of items) {
          assert.ok(row.title && row.body,lang+' '+row.image);
          const path = 'dist/howto/'+ctx.manual.screenshot(row,lang,model.shape);
          if(['rosary','audio','intentions-editor'].includes(row.image)){
            assert.equal(path.includes('/'+model.shape+'/'),model.shape!=='round');
          }
          assert.ok(path.startsWith('dist/howto/screens/'+lang+'/'),path);
          assert.equal(readFileSync(path).toString('ascii',8,12),'WEBP',path);
        }
      }
    }
  }
});

test('profile selection respects links, saved choice and restricted browser storage', async () => {
  const { buildSync } = await import('esbuild');
  const src = buildSync({entryPoints:['src/profiles.ts'],bundle:true,format:'iife',globalName:'profiles',write:false}).outputFiles[0].text;
  const context = {URLSearchParams,location:{search:''},localStorage:{getItem(){return 'esp32-c3-01'}}};
  const profiles = new (await import("node:vm")).Script(src+';profiles').runInNewContext(context);
  assert.equal(profiles.currentModel().audio,false);
  context.location.search='?device=esp32-s3-touch-amoled-1-8-landscape';
  assert.equal(profiles.currentModel().shape,'landscape');
  assert.equal(profiles.currentModel().audio,true);
  context.localStorage=null;
  context.location.search='';
  assert.equal(profiles.currentModel().shape,'portrait');
  profiles.remember('esp32-c3-01');
});
