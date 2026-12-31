import { build } from 'esbuild';
import { readFile,writeFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import { join } from 'node:path';

const base='https://drlechk.github.io/smartrosary-howto/howto/';
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const books=['guide','dashboard','companion'];
const keywords = {
  en: 'Digital Rosary, Electronic Rosary, Electric Rosary, Smart Rosary',
  de: 'Digitaler Rosenkranz, Elektronischer Rosenkranz, Elektrischer Rosenkranz, Smarter Rosenkranz, Intelligenter Rosenkranz, Smart Rosary',
  pl: 'Różaniec cyfrowy, Różaniec elektroniczny, Różaniec elektryczny, Różaniec inteligentny, Smart Rosary',
  fr: 'Chapelet numérique, Chapelet électronique, Chapelet électrique, Chapelet intelligent, Smart Rosary',
  es: 'Rosario digital, Rosario electrónico, Rosario eléctrico, Rosario inteligente, Smart Rosary',
  pt: 'Terço digital, Terço eletrónico, Terço elétrico, Terço inteligente, Smart Rosary',
  it: 'Rosario digitale, Rosario elettronico, Rosario elettrico, Rosario intelligente, Smart Rosary',
  la: 'Rosarium digitale, Rosarium electronicum, Rosarium electricum, Rosarium intellegens, Smart Rosary'
};
const descriptions = {
  de: {
    guide: 'Wie funktioniert ein elektronischer Rosary? Die Anleitung für Smart Rosary zeigt dir, wie du den Rosenkranz auflädst, ein Geheimnis auswählst und betest.',
    dashboard: 'Verbinde deinen elektronischen Rosenkranz über USB oder Bluetooth mit dem Smart Rosary Dashboard. Lerne, wie du Anliegen planst und den Gebetsverlauf ansiehst.',
    companion: 'So koppelst du deinen digitalen Rosenkranz per Bluetooth mit der Smart Rosary Companion App für Android und überträgst Bilder und Gebetsanliegen.'
  },
  en: {
    guide: 'Learn how to charge your Smart Rosary, select the mysteries and pray with an electronic rosary. Follow the illustrated steps for your model.',
    dashboard: 'Connect your electronic rosary to the Smart Rosary Dashboard via USB or Bluetooth. Learn to schedule intentions and review your prayer history.',
    companion: 'Pair your digital rosary with Smart Rosary Companion for Android over Bluetooth. Learn how to transfer pictures and prayer intentions.'
  },
  pl: {
    onoff: 'Jak włączyć i wyłączyć różaniec elektroniczny Smart Rosary? Interaktywna instrukcja pokazuje krok po kroku, którego przycisku użyć.',
    charging: 'Jak naładować różaniec elektroniczny Smart Rosary przez USB-C? Sprawdź, co dzieje się po podłączeniu kabla.',
    nav: 'Poznaj ekrany różańca elektronicznego Smart Rosary. Przećwicz nawigację za pomocą gestów i interaktywnej mapy.',
    praying: 'Jak modlić się na różańcu elektronicznym Smart Rosary? Wybierz tajemnicę i przechodź przyciskiem od jednej modlitwy do następnej.',
    guide: 'Jak działa różaniec elektroniczny Smart Rosary? Zobacz, jak naładować urządzenie, wybrać tajemnice i rozpocząć modlitwę.',
    dashboard: 'Połącz różaniec elektroniczny z panelem Smart Rosary przez USB lub Bluetooth. Zobacz, jak zaplanować intencje i sprawdzić historię modlitwy.',
    companion: 'Sparuj różaniec elektroniczny z aplikacją Smart Rosary Companion na Androida przez Bluetooth. Dowiedz się, jak przesyłać zdjęcia i intencje.'
  },
  fr: {
    guide: 'Comment utiliser le chapelet électronique Smart Rosary ? Découvrez comment le recharger, choisir les mystères et commencer la prière.',
    dashboard: 'Reliez votre chapelet électronique au tableau de bord Smart Rosary par USB ou Bluetooth. Apprenez à planifier vos intentions et à consulter votre historique.',
    companion: 'Associez votre chapelet électronique à Smart Rosary Companion pour Android par Bluetooth et apprenez à transférer des photos et des intentions de prière.'
  },
  es: {
    guide: '¿Cómo funciona el rosario electrónico Smart Rosary? Aprende a cargar el dispositivo, elegir los misterios y empezar a rezar.',
    dashboard: 'Conecta tu rosario electrónico al panel de Smart Rosary por USB o Bluetooth. Aprende a programar intenciones y consultar el historial de oración.',
    companion: 'Vincula tu rosario electrónico con Smart Rosary Companion para Android por Bluetooth. Aprende a transferir fotos e intenciones de oración.'
  },
  pt: {
    guide: 'Como funciona o terço eletrónico Smart Rosary? Aprenda a carregar o dispositivo, escolher os mistérios e começar a rezar.',
    dashboard: 'Ligue o terço eletrónico ao painel Smart Rosary por USB ou Bluetooth. Saiba como agendar intenções e consultar o histórico de oração.',
    companion: 'Emparelhe o terço eletrónico com a aplicação Smart Rosary Companion para Android por Bluetooth. Aprenda a transferir fotografias e intenções de oração.'
  },
  it: {
    guide: 'Come funziona il rosario elettronico Smart Rosary? Scopri come ricaricare il dispositivo, scegliere i misteri e iniziare a pregare.',
    dashboard: 'Collega il rosario elettronico al pannello Smart Rosary tramite USB o Bluetooth. Scopri come programmare le intenzioni e consultare la cronologia delle preghiere.',
    companion: 'Abbina il rosario elettronico a Smart Rosary Companion per Android tramite Bluetooth. Scopri come trasferire foto e intenzioni di preghiera.'
  },
  la: {
    guide: 'Quomodo rosario electronico Smart Rosary utaris, vim electricam restituas, mysteria eligas et orare incipias.',
    dashboard: 'Disce quomodo rosarium electronicum cum tabula Smart Rosary per USB vel Bluetooth coniungas, intentiones disponas et preces praeteritas inspicias.',
    companion: 'Disce quomodo rosarium electronicum cum applicatione Smart Rosary Companion in Android per Bluetooth coniungas et imagines atque intentiones transferas.'
  }
};
// Keep the date of each manual or interactive lesson's last content release.
const modified = {
  guide: '2026-12-31',
  dashboard: '2026-12-31',
  companion: '2026-12-31',
  onoff: '2026-12-31',
  charging: '2026-12-31',
  nav: '2026-12-31',
  praying: '2026-12-31'
};
const file=(book,lang)=>book+(lang?'-'+lang:'')+'.html';
const meta=(title,desc,url,terms)=>[
  '<title>'+escape(title)+'</title>',
  '<meta name="description" content="'+escape(desc)+'">',
  '<meta name="keywords" content="'+escape(terms)+'">',
  '<link rel="canonical" href="'+url+'">'
].join('\n    ');

// Use the interactive manual's own chapters, translations and default model.
export async function publishManuals(out) {
  const bundle=await build({stdin:{contents:`
    export * from './src/manual';
    export {companionChapters} from './src/companion';
    export {words,languages} from './src/manual-text';
  `,resolveDir:process.cwd()},bundle:true,format:'iife',globalName:'manual',write:false});
  const ctx={window:{}};
  runInNewContext(bundle.outputFiles[0].text,ctx);
  const {models,chapters,dashboardChapters,companionChapters,languages,words}=ctx.manual;
  const dir=join(out,'howto');
  // The interactive lessons and default manual URLs serve all eight languages.
  const defaultKeywords = [...new Set(languages.flatMap(lang=>keywords[lang].split(', ')))].join(', ');
  for(const name of ['howto-i18n',...languages.map(lang=>'lang/'+lang)])
    runInNewContext(await readFile(join(dir,name+'.js'),'utf8'),ctx);
  const entries=[];
  const addPage=(name,id)=>entries.push(
    '  <url><loc>'+base+name+'</loc><lastmod>'+modified[id]+'</lastmod></url>');
  for(const book of books) {
    const source=await readFile(join(dir,file(book)),'utf8');
    const versions=[...languages,null];
    const alts=versions.map(code=>'<link rel="alternate" hreflang="'+(code||'x-default')+
      '" href="'+base+file(book,code)+'">').join('\n    ');
    for(const code of versions){
      const lang=code || 'en';
      const t=words(lang);
      const label={guide:t('manual'),dashboard:t('dashboardHelp'),companion:t('appGuide')};
      const title=(book==='companion'?'Smart Rosary Companion · ':'Smart Rosary · ')+label[book];
      const desc=t({guide:'note',dashboard:'dashboardNote',companion:'appNote'}[book]);
      const rows=book==='guide'?chapters(models[0],lang):book==='dashboard'?dashboardChapters(lang):companionChapters(lang);
      const content=rows.map(({id,items})=>'<section id="'+id+'"><h2>'+escape(t(id))+'</h2>'+
        items.map(item=>'<h3>'+escape(item.title)+'</h3>'+item.body.split(/\n+/).map(p=>'<p>'+escape(p)+'</p>').join('')).join('')+
        '</section>').join('\n');
      const nav=books.filter(b=>b!==book).map(b=>'<a href="'+file(b,lang)+'">'+escape(label[b])+'</a>').join(' · ');
      const name=file(book,code);
      const html=source.replace('lang="en"',code?'lang="'+code+'" data-locale="'+code+'"':'lang="en"')
        .replace(/<title>.*?<\/title>/,()=>meta(title,descriptions[lang][book],base+name,code ? keywords[lang] : defaultKeywords)+'\n    '+alts)
        .replace(/<main id="manual"[^>]*>/,tag=>tag+'<article class="manual-static"><h1>'+escape(title)+
          '</h1><p>'+escape(desc)+'</p><nav>'+nav+'</nav>'+content+'</article>');
      await writeFile(join(dir,name),html);
      addPage(name,book);
    }
  }
  for(const [lesson,id] of Object.entries({'010_onoff':'onoff','011_charging':'charging','020_nav':'nav','030_praying':'praying'})){
    const name=lesson+'.html';
    const source=await readFile(join(dir,name),'utf8');
    const {tutorial}=ctx.window.SmartRosaryHowtoI18n.getTutorial(id,'pl');
    const html=source.replace('<title></title>',meta(tutorial.documentTitle,descriptions.pl[id],base+name,defaultKeywords))
      .replace('<body>','<body>\n    <noscript><h1>'+escape(tutorial.panelTitle)+'</h1><p>'+escape(tutorial.panelBody)+
        '</p><a href="guide-pl.html">'+escape(words('pl')('manual'))+'</a></noscript>');
    await writeFile(join(dir,name),html);
    addPage(name,id);
  }
  await writeFile(join(out,'sitemap.xml'),['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,'</urlset>',''].join('\n'));
}
