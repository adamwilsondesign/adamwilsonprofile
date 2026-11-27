const { chromium } = require('playwright');
const OUT = '/home/user/adamwilsonprofile/docs/teardown/screens/';
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://root-food.com/', { waitUntil: 'networkidle', timeout: 60000 });
  await p.waitForTimeout(6000);
  await p.evaluate(() => document.getElementById('iubenda-cs-banner')?.remove());
  await p.screenshot({ path: OUT + 'desktop-00-hero.png' });
  await p.mouse.move(700, 450);
  // measure wheel mapping
  const x0 = await p.evaluate(() => window.scrollX);
  await p.mouse.wheel(0, 500); await p.waitForTimeout(2500);
  const x1 = await p.evaluate(() => window.scrollX);
  console.log('wheel dy=500 ->', x1 - x0);
  await p.mouse.wheel(500, 0); await p.waitForTimeout(2500);
  console.log('wheel dx=500 ->', (await p.evaluate(() => window.scrollX)) - x1);
  // sweep
  let i = 1;
  const total = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  for (let target = 1000; target <= total + 1000; target += 1100) {
    await p.evaluate(t => window.scrollTo(t, 0), Math.min(target, total));
    // drive lenis too
    await p.evaluate(t => { if (window.$nuxt?.$lenis) window.$nuxt.$lenis.scrollTo(t, {immediate:true}); }, Math.min(target, total));
    await p.waitForTimeout(1800);
    const sx = await p.evaluate(() => Math.round(window.scrollX));
    await p.screenshot({ path: OUT + `desktop-${String(i).padStart(2,'0')}-x${sx}.png` });
    i++;
    if (target >= total) break;
  }
  console.log('total', total, 'shots', i);
  await b.close();
})();
