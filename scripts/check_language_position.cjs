// Optional browser regression check. Requires Playwright and Chromium.
// From the repo root, run python3 -m http.server 8000 --bind 127.0.0.1
// In another terminal, run node scripts/check_language_position.cjs
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

async function check(browser, width, initial) {
  const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const url = new URL(process.argv[2] || 'http://127.0.0.1:8000/');
  url.searchParams.set('lang', initial);
  await page.goto(url.href, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#benchmarksTbody tr');
  await page.evaluate(() => document.fonts.ready);

  const table = '#applications .table-wrap';
  const figure = '#data-processing';
  const paragraph = '[data-i18n="s6AtlasLead"]';
  const benchmark = '#benchmarksTbody tr[data-bidx="15"]';
  const other = initial === 'zh' ? 'en' : 'zh';
  for (const selector of [figure, '#sec6DiagLab', paragraph, '.s6-atlas-shell', benchmark, '#benchmark-results', table]) {
    const block = page.locator(selector);
    await block.scrollIntoViewIfNeeded();
    if (selector === figure) await page.waitForSelector(figure + '.ifig-ready');
    if (selector === table) await block.evaluate(el => { el.scrollTop = 365; });

    // Give nearby lazy figures time to mount before measuring the baseline.
    await block.evaluate(async el => {
      const offset = () => el.getBoundingClientRect().top - 208;
      for (let attempt = 0; attempt < 5; attempt++) {
        window.scrollBy({ top: offset(), behavior: 'instant' });
        await new Promise(resolve => setTimeout(resolve, 300));
        if (Math.abs(offset()) < 1) break;
      }
    });
    const snapshot = () => block.evaluate(async el => {
      await document.fonts.ready;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const edge = el.querySelector('thead th')?.getBoundingClientRect().bottom;
      const row = [...el.querySelectorAll('tbody tr')].findIndex(tr => tr.getBoundingClientRect().bottom > edge + 1);
      return { top: el.getBoundingClientRect().top, row };
    });
    const before = await snapshot();
    assert.ok(Math.abs(before.top - 208) < 2, 'Could not position ' + selector);
    if (selector === table) assert.ok(before.row > 0);
    for (const lang of [other, initial]) {
      // Click at viewport coordinates so automation does not scroll the fixed header.
      const button = await page.locator('#langPill [data-lang="' + lang + '"]').boundingBox();
      await page.mouse.click(button.x + button.width / 2, button.y + button.height / 2);
      await page.waitForFunction(code => document.documentElement.lang.startsWith(code), lang);
      const after = await snapshot();
      const label = `${width}px ${selector} → ${lang}`;
      assert.ok(Math.abs(after.top - before.top) <= 2, `${label} moved from ${before.top} to ${after.top}`);
      assert.equal(after.row, before.row, label);
    }
  }
  assert.deepEqual(errors, []);
  await page.close();
  console.log(`Reading position preserved at ${width}px from ${initial}`);
}

async function main() {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
  try {
    await check(browser, 1280, 'zh');
    await check(browser, 390, 'en');
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
