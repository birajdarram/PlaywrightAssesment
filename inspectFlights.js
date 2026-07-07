const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://phptravels.net/flights', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);

  try {
    await page.getByRole('button', { name: 'I Understand & Continue' }).click({ timeout: 5000 });
  } catch (e) {
    console.log('modal click err', e.message);
  }

  console.log('title', await page.title());
  console.log('buttons', (await page.locator('button').evaluateAll(els => els.map(el => el.textContent?.trim()).filter(Boolean))).filter(x => /I Understand|Continue|One Way|Round Trip|Search Flights|close/i.test(x)).slice(0, 20));
  console.log('inputs', JSON.stringify(await page.locator('input').evaluateAll(els => els.map(el => ({ placeholder: el.getAttribute('placeholder'), id: el.id, name: el.getAttribute('name'), type: el.getAttribute('type'), value: el.value, class: el.getAttribute('class') }))), null, 2));
  await browser.close();
})();
