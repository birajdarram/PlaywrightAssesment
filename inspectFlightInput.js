const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://phptravels.net/flights', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.getByRole('button', { name: 'I Understand & Continue' }).click({ timeout: 5000 }).catch(() => {});

  const dep = page.locator('#fl_from_q');
  await dep.waitFor({ state: 'visible', timeout: 10000 });
  await dep.fill('Pune');
  await page.waitForTimeout(2000);
  console.log('dep value', await dep.inputValue());

  const arr = page.locator('#fl_to_q');
  await arr.waitFor({ state: 'visible', timeout: 10000 });
  await arr.fill('Delhi');
  await page.waitForTimeout(2000);
  console.log('arr value', await arr.inputValue());

  await browser.close();
})();
