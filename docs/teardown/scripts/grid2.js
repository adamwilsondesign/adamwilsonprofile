const { chromium } = require('playwright');
const OUT = '/home/user/adamwilsonprofile/docs/teardown/screens/';
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://root-food.com/', { waitUntil: 'networkidle', timeout: 60000 });
  await p.waitForTimeout(6000);
  await p.evaluate(() => document.getElementById('iubenda-cs-banner')?.remove());
  const gx = await p.evaluate(() => document.querySelector('.grid').getBoundingClientRect().left + scrollX);
  await p.evaluate(x => window.scrollTo(x - 300, 0), gx); await p.waitForTimeout(2000);
  const box = await p.evaluate(() => { const g = document.querySelector('.grid').getBoundingClientRect(); return [g.left, g.width]; });
  console.log('grid box', box);
  // hover a tile
  const tile = await p.$('.grid__row__item >> nth=4');
  const bb = await tile.boundingBox();
  await p.mouse.move(bb.x + bb.width/2, bb.y + bb.height/2); await p.waitForTimeout(800);
  await p.screenshot({ path: OUT + 'desktop-gallery-hover.png' });
  const cur = await p.evaluate(() => { const c = document.querySelector('.cursor'); return c.outerHTML.slice(0,400) + ' | ' + getComputedStyle(c.querySelector('.cursor__circle')).width; });
  console.log('CURSOR', cur);
  await p.mouse.down(); await p.mouse.up();
  const t0 = Date.now();
  for (const t of [80, 200, 350, 500, 700, 1000, 1500]) { while (Date.now() - t0 < t) await p.waitForTimeout(10); await p.screenshot({ path: OUT + `desktop-gallery-expand-${t}ms.png` }); }
  const st = await p.evaluate(() => {
    const g = document.querySelector('.grid'); const r = e => { const b = e.getBoundingClientRect(); return `${Math.round(b.width)}x${Math.round(b.height)} @${Math.round(b.left)},${Math.round(b.top)}`; };
    return { cls: g.className, inner: r(g.querySelector('.grid__inner')), html: document.documentElement.className, open: [...document.querySelectorAll('[class*=is-]')].map(e=>e.className).filter(c=>/open|expand|active|zoom/.test(c)).slice(0,10), item: r(document.querySelectorAll('.grid__row__item')[4]) };
  });
  console.log('AFTER CLICK', JSON.stringify(st, null, 1));
  await p.keyboard.press('Escape'); await p.waitForTimeout(1500);
  await p.screenshot({ path: OUT + 'desktop-gallery-after-close.png' });
  await b.close();
})();
