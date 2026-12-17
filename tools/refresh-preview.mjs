import {readFileSync, writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';

const root = new URL('../', import.meta.url);
const home = readFileSync(new URL('index.html',root),'utf8');
const target = new URL('preview.html',root);
let preview = readFileSync(target,'utf8');

function copy(name,from,to) {
  const start = home.indexOf(from);
  const end = home.indexOf(to,start);
  const marker = new RegExp(`<!-- ${name}:start -->[\\s\\S]*?<!-- ${name}:end -->`);
  assert(start >= 0 && end > start && marker.test(preview),name);
  let block = home.slice(start,end).trim()
    .replace('id="admission"','id="apply"')
    .replaceAll('href="#admission"','href="#apply"')
    .replace(/<svg class="brand__cube"[\s\S]*?<\/svg>/,'<img src="assets/img/bsk.svg" alt="">')
    .replaceAll('<nav class="footer__nav"', '<div role="navigation" class="footer__nav"')
    .replaceAll('</nav>', '</div>');
  if (name === 'footer') {
    for (const [id,file] of Object.entries({about:'about',programs:'specialties',apply:'applicants',students:'students'})) {
      block = block.replace(`href="#${id}"`, `href="${file}.html"`);
    }
    block = block.replace('<a href="#life">Жизнь колледжа</a>', `$&
        <a href="news.html">Новости</a>
        <a href="contacts.html">Контакты</a>`);
  }
  preview = preview.replace(marker,()=>`<!-- ${name}:start -->\n${block}\n<!-- ${name}:end -->`);
}
copy('college','<div class="marquee"', '<!-- ======================= PROGRAMS');
copy('sections','<section class="section section--paper" id="admission"', '</main>');
copy('footer','<footer class="footer">','<script src="js/app.js">');
for (const id of ['about','programs','apply','students','life','news','contacts','contactForm','snackbar']) {
  assert.equal(preview.split(`id="${id}"`).length,2,id);
}
writeFileSync(target,preview);
