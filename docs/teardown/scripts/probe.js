const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://root-food.com/', { waitUntil: 'networkidle', timeout: 60000 });
  await p.waitForTimeout(4000);
  const info = await p.evaluate(() => {
    const out = {};
    out.title = document.title;
    out.scroll = { sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight, bodyH: document.body.scrollHeight };
    out.fonts = [...document.fonts].map(f => `${f.family} ${f.weight} ${f.style} ${f.status}`);
    out.htmlClass = document.documentElement.className;
    const tree = (el, d) => d > 4 ? '' : [...el.children].map(c => '  '.repeat(d) + c.tagName.toLowerCase() + (c.id ? '#' + c.id : '') + (c.className && typeof c.className === 'string' ? '.' + c.className.trim().split(/\s+/).slice(0,3).join('.') : '') + ` [${Math.round(c.getBoundingClientRect().width)}x${Math.round(c.getBoundingClientRect().height)} @${Math.round(c.getBoundingClientRect().left)},${Math.round(c.getBoundingClientRect().top)}]\n` + tree(c, d + 1)).join('');
    out.tree = tree(document.body, 0).slice(0, 9000);
    out.text = document.body.innerText.slice(0, 3000);
    return out;
  });
  console.log(JSON.stringify(info, null, 1));
  await b.close();
})();
