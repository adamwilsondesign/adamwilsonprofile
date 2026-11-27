const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://root-food.com/', { waitUntil: 'networkidle', timeout: 60000 });
  await p.waitForTimeout(6000);
  await p.evaluate(() => document.getElementById('iubenda-cs-banner')?.remove());
  const comp = await p.evaluate(() => {
    const r = e => { const b = e.getBoundingClientRect(); return `${Math.round(b.width)}x${Math.round(b.height)} @x${Math.round(b.left + scrollX)},y${Math.round(b.top)}`; };
    const s = document.querySelector('.section--who');
    return [...s.children].map(c => c.className + ' ' + r(c) + ' pad:' + getComputedStyle(c).padding + '\n    ' + [...c.querySelectorAll('.picture__wrapper, p, h2, h3, [class*=title], [class*=label]')].slice(0,6).map(e => e.tagName + '.' + (e.className||'') + ' ' + r(e)).join('\n    '));
  });
  console.log(comp.join('\n'));
  // motion: sample section 2 intro words + chars
  const sx = await p.evaluate(() => document.querySelector('.section--who').getBoundingClientRect().left + scrollX);
  await p.evaluate(x => window.scrollTo(x - 1500, 0), sx); await p.waitForTimeout(1500);
  const sample = () => p.evaluate(() => {
    const s = document.querySelector('.section--who');
    const ch = s.querySelector('.char'); const w = s.querySelector('.word'); const pic = s.querySelector('.media img');
    const g = e => e ? getComputedStyle(e).transform + ' op' + getComputedStyle(e).opacity : '-';
    return { t: performance.now()|0, char: g(ch), charParent: g(ch?.parentElement), word: g(w), pic: g(pic) };
  });
  await p.evaluate(x => window.scrollTo(x - 200, 0), sx);
  const out = [];
  for (let i = 0; i < 24; i++) { out.push(await sample()); await p.waitForTimeout(90); }
  const t0 = out[0].t; out.forEach(o => console.log(o.t - t0, '| char', o.char, '| word', o.word, '| pic', o.pic));
  await b.close();
})();
