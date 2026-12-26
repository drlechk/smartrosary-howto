import { mkdir, readFile, writeFile, cp, mkdtemp, rename, rm } from 'node:fs/promises';
import { publishManuals } from './search.mjs';
import { join } from 'node:path';

const pages = ["howto/010_onoff.html", "howto/011_charging.html", "howto/020_nav.html", "howto/030_praying.html", "howto/guide.html", "howto/dashboard.html", "howto/companion.html"];
const temp = await mkdtemp('.web-build-');
const out = join(temp,'site');
try {
  await mkdir(out);

  const files = ["package.json", "package-lock.json", "LICENSE", "README-LICENSES.md", "design", "index.html", "howto", "assets/overlay.png", "asset-data.js", "bg", "data", "dom-to-svg.js", "intentions", "lang", "mystery-title.js", "smartrosary-language-fixtures.js", "smartrosary-logo.svg", "smartrosary-mockup.js", "styles.css"];
  for (const name of files) {
    await cp(name, join(out,name), { recursive:true, filter: path => path !== join('howto','skills') && !path.split('/').some(s => s.startsWith('.')) });
  }
  for (const name of pages) {
    const file = join(out,name);
    const html = (await readFile(file,'utf8'))
      .trimEnd();
    if (!html.includes('design/site.js')) throw new Error('Missing entry in '+file);
    await writeFile(file,html);
  }
  await publishManuals(out);
  await writeFile(join(out,'.nojekyll'), '');
  // Publish only after every asset has been generated successfully.
  await rm('dist',{recursive:true,force:true});
  await rename(out,'dist');
} finally {
  await rm(temp,{recursive:true,force:true});
}
