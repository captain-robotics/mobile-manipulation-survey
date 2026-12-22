// Optional Playwright check against a running copy of the survey.
// PLAYWRIGHT_CHANNEL=chrome node scripts/check_figure4.cjs http://127.0.0.1:8000/
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

async function check(browser, touch) {
  const page = await browser.newPage({
    viewport: { width: touch ? 390 : 1280, height: 850 },
    hasTouch: touch,
    reducedMotion: touch ? 'reduce' : 'no-preference',
  });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const url = new URL(process.argv[2] || 'http://127.0.0.1:8000/');
  url.searchParams.set('lang', 'zh');
  url.hash = 'boundary-squeeze';
  await page.goto(url.href, { waitUntil: 'domcontentloaded' });
  const figure = page.locator('#boundary-squeeze');
  await figure.scrollIntoViewIfNeeded();
  const scene = figure.locator('.fx-scene');
  await scene.waitFor();
  await page.evaluate(() => document.fonts.ready);
  const buttons = scene.locator('.fx-layer');
  const seams = scene.locator('.fx-seam');
  const cdp = touch && await page.context().newCDPSession(page);
  const finger = (type, x, y) => cdp.send('Input.dispatchTouchEvent', {
    type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }],
  });

  async function drag(handle, rows) {
    const box = await handle.boundingBox();
    const x = box.x + box.width * .6;
    const y = box.y + box.height / 2;
    const dy = rows * (await scene.boundingBox()).height / 3;
    if (touch) {
      await finger('touchStart', x, y);
      for (let i = 1; i <= 8; i++) await finger('touchMove', x, y + dy * i / 8);
      await finger('touchEnd');
    } else {
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x, y + dy, { steps: 8 });
      await page.mouse.up();
    }
  }

  async function expectOwner(index) {
    // Verify both the semantic owner and the geometry at rest. The motion
    // prediction row always stays in place, even if its module vanishes.
    await page.waitForFunction(owner => {
      const scene = document.querySelector('#boundary-squeeze .fx-scene');
      const row = scene.clientHeight / 3;
      const target = [1, 0, 1][owner];
      return [...scene.querySelectorAll('.fx-layer')].every((el, i) => {
        const height = row * (i === owner ? 2 : i === target ? 0 : 1);
        return el.disabled === (i === target) && el.matches('[aria-pressed="true"]') === (i === owner)
          && Math.abs(el.getBoundingClientRect().height - height) < 1;
      });
    }, index, { timeout: 3500 });
    const motion = scene.locator('.fx-task').nth(1);
    const box = await scene.boundingBox();
    assert.ok(Math.abs((await motion.boundingBox()).y - box.y - box.height / 3) < 1);
    assert.equal(await motion.locator('strong').innerText(), '预测运动');
    if (index !== -1) {
      const method = scene.locator('.fx-method').nth([1, 0, 1][index]);
      assert.match(await method.innerText(), [/工具或代码/, /思维链/, /运动先验/][index]);
    }
  }

  await buttons.first().focus(); // Stop the first-visit hint before measuring.
  await scene.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expectOwner(-1);
  await drag(seams.first(), .18);
  await expectOwner(-1);
  for (const [i, travel] of [.72, -.72, -.72].entries()) {
    const seam = seams.nth(i === 2 ? 1 : 0);
    await drag(seam, travel);
    await expectOwner(i);
    await drag(seam, -travel);
    await expectOwner(-1);
  }
  if (touch) {
    await buttons.last().tap();
    await expectOwner(2);
    await figure.locator('.fx-reset').tap();
  } else {
    await buttons.first().press('ArrowDown');
    await expectOwner(0);
    await page.keyboard.press('Escape');
    await expectOwner(-1);
    await buttons.nth(1).press('Enter');
    await expectOwner(1);
    await buttons.nth(1).press('Space');
  }
  await expectOwner(-1);
  await buttons.first().click();
  await expectOwner(0);
  const english = await page.locator('#langPill [data-lang="en"]').boundingBox();
  await page.mouse.click(english.x + english.width / 2, english.y + english.height / 2);
  await scene.getByText('Predict motion', { exact: true }).waitFor();
  assert.equal(await buttons.first().getAttribute('aria-pressed'), 'true');
  assert.equal(await buttons.nth(1).isDisabled(), true);
  assert.deepEqual(errors, []);
  await page.close();
  console.log('Fig. 4 passed with ' + (touch ? 'touch and reduced motion' : 'mouse and keyboard'));
}

async function main() {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
  try {
    await check(browser, false);
    await check(browser, true);
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
