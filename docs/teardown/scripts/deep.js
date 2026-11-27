const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://root-food.com/', { waitUntil: 'networkidle', timeout: 60000 });
  await p.waitForTimeout(5000);
  await p.evaluate(() => document.getElementById('iubenda-cs-banner')?.remove());
  const info = await p.evaluate(() => {
    const r = e => { const b = e.getBoundingClientRect(); return `${Math.round(b.width)}x${Math.round(b.height)} @${Math.round(b.left)},${Math.round(b.top)}`; };
    const cs = (e) => { const s = getComputedStyle(e); return { ff: s.fontFamily, fs: s.fontSize, fw: s.fontWeight, lh: s.lineHeight, ls: s.letterSpacing, tt: s.textTransform, color: s.color, bg: s.backgroundColor }; };
    const content = document.querySelector('.content');
    const panels = [...content.children].map(c => ({ cls: c.className, box: r(c), bg: getComputedStyle(c).backgroundColor, kids: [...c.children].map(k => k.className + ' ' + r(k)).slice(0,12) }));
    // collect unique text styles
    const styles = {};
    document.querySelectorAll('main *').forEach(e => {
      const t = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim();
      if (!t) return;
      const s = cs(e);
      const k = [s.ff, s.fs, s.fw, s.lh, s.ls, s.tt].join(' | ');
      (styles[k] ||= { n: 0, ex: [], cls: e.className, color: s.color }).n++;
      if (styles[k].ex.length < 3) styles[k].ex.push(t.slice(0, 50));
    });
    const bgs = {};
    document.querySelectorAll('main *').forEach(e => { const c = getComputedStyle(e).backgroundColor; if (c !== 'rgba(0, 0, 0, 0)') bgs[c] = (bgs[c]||0)+1; });
    const hero = document.querySelector('.hero');
    const heroTree = [...hero.querySelectorAll('*')].slice(0, 40).map(e => e.tagName + '.' + e.className + ' ' + r(e));
    const header = [...document.querySelectorAll('main *')].filter(e => /menu|connect|header|nav/i.test(e.className)).slice(0,20).map(e => e.tagName+'.'+e.className+' '+r(e)+' pos:'+getComputedStyle(e).position);
    return { panels, styles, bgs, heroTree, header, bodyBg: getComputedStyle(document.body).backgroundColor };
  });
  console.log(JSON.stringify(info, null, 1));
  await b.close();
})();
