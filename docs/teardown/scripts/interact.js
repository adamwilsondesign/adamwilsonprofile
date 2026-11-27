const { chromium } = require('playwright');
const OUT = '/home/user/adamwilsonprofile/docs/teardown/screens/';
const kill = p => p.evaluate(() => document.getElementById('iubenda-cs-banner')?.remove());
(async () => {
  const b = await chromium.launch();
  // DESKTOP menu
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://root-food.com/', { waitUntil: 'networkidle', timeout: 60000 });
  await p.waitForTimeout(6000); await kill(p);
  await p.click('.nav button >> nth=0');
  for (const t of [150, 400, 800, 1600]) { await p.waitForTimeout(t === 150 ? 150 : t - [150,400,800,1600][[150,400,800,1600].indexOf(t)-1]); await p.screenshot({ path: OUT + `desktop-menu-open-${t}ms.png` }); }
  const menu = await p.evaluate(() => {
    const r = e => { const b = e.getBoundingClientRect(); return `${Math.round(b.width)}x${Math.round(b.height)} @${Math.round(b.left)},${Math.round(b.top)}`; };
    const vis = [...document.querySelectorAll('body *')].filter(e => { const b = e.getBoundingClientRect(); return b.width > 50 && b.left < 1440 && b.right > 0 && /menu|overlay|thumb|band/i.test(e.className); });
    return vis.slice(0, 30).map(e => e.tagName + '.' + e.className + ' ' + r(e) + ' bg:' + getComputedStyle(e).backgroundColor + ' tr:' + getComputedStyle(e).transform + ' tdur:' + getComputedStyle(e).transitionDuration + ' ' + getComputedStyle(e).transitionTimingFunction);
  });
  console.log('MENU', JSON.stringify(menu, null, 1));
  // hover a band in menu for thumbnail
  await p.mouse.move(1160, 450); await p.waitForTimeout(800);
  await p.screenshot({ path: OUT + 'desktop-menu-hover-chapter.png' });
  await p.keyboard.press('Escape'); await p.waitForTimeout(400);
  // GALLERY
  const p2 = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p2.goto('https://root-food.com/', { waitUntil: 'networkidle', timeout: 60000 });
  await p2.waitForTimeout(6000); await kill(p2);
  const gx = await p2.evaluate(() => document.querySelector('.grid').getBoundingClientRect().left + scrollX);
  await p2.evaluate(x => window.scrollTo(x - 300, 0), gx); await p2.waitForTimeout(2000);
  await p2.screenshot({ path: OUT + 'desktop-gallery-collapsed.png' });
  const gi = await p2.evaluate(() => { const g = document.querySelector('.grid'); return { html: g.outerHTML.slice(0, 1500), kids: [...g.querySelectorAll('*')].slice(0,15).map(e => e.tagName+'.'+e.className) }; });
  console.log('GRID', JSON.stringify(gi, null, 1));
  const tile = await p2.$('.grid img, .grid picture, .grid [class*=item]');
  const bb = await tile.boundingBox();
  await p2.mouse.click(bb.x + bb.width/2, bb.y + bb.height/2);
  const times = [100, 250, 450, 700, 1000, 1600];
  let last = 0;
  for (const t of times) { await p2.waitForTimeout(t - last); last = t; await p2.screenshot({ path: OUT + `desktop-gallery-expand-${t}ms.png` }); }
  const exp = await p2.evaluate(() => [...document.querySelectorAll('body *')].filter(e => { const b = e.getBoundingClientRect(); return b.width > 400 && /expand|zoom|full|detail|grid|modal|lightbox|swiper/i.test(e.className); }).slice(0,15).map(e => e.tagName+'.'+e.className+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)+' bg:'+getComputedStyle(e).backgroundColor));
  console.log('EXPANDED', JSON.stringify(exp, null, 1));
  await p2.keyboard.press('Escape'); await p2.waitForTimeout(1500);
  await p2.screenshot({ path: OUT + 'desktop-gallery-after-escape.png' });
  // MOBILE
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  const m = await ctx.newPage();
  await m.goto('https://root-food.com/', { waitUntil: 'networkidle', timeout: 60000 });
  await m.waitForTimeout(6000); await kill(m);
  const mi = await m.evaluate(() => ({ sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight, h1: getComputedStyle(document.querySelector('.hero__word__char')).fontSize, body: [...document.querySelectorAll('.content [class*=intro] *, .content .text *')].slice(0,40).filter(e=>e.childNodes[0]?.nodeType===3).map(e => e.className+' '+getComputedStyle(e).fontSize+'/'+getComputedStyle(e).lineHeight).slice(0,10) }));
  console.log('MOBILE', JSON.stringify(mi));
  await m.screenshot({ path: OUT + 'mobile-00-hero.png' });
  const H = mi.sh; let i = 1;
  for (let y = 844; y < H; y += Math.max(844, Math.floor(H / 22))) { await m.evaluate(y => window.scrollTo(0, y), y); await m.waitForTimeout(1200); await m.screenshot({ path: OUT + `mobile-${String(i++).padStart(2,'0')}-y${y}.png` }); }
  // mobile menu
  await m.evaluate(() => window.scrollTo(0, 0)); await m.waitForTimeout(800);
  const btn = await m.$('button:visible');
  if (btn) { await btn.click(); await m.waitForTimeout(1200); await m.screenshot({ path: OUT + 'mobile-menu-open.png' }); }
  await b.close();
})();
