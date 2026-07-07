const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://phptravels.net/flights', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.getByRole('button', { name: 'I Understand & Continue' }).click({ timeout: 5000 }).catch(() => {});

  await page.locator('#fl_from_q').evaluate((el) => {
    (el).value = 'Pune';
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });
  await page.waitForTimeout(2000);

  await page.locator('#fl_to_q').evaluate((el) => {
    (el).value = 'Delhi';
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });
  await page.waitForTimeout(2000);

  await page.locator('#flights_departure_date').evaluate((el) => {
    (el).value = '2026-07-08';
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });

  await page.locator('input[name="from"]').evaluate((el) => {
    (el).value = 'PNQ';
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });
  await page.locator('input[name="to"]').evaluate((el) => {
    (el).value = 'DEL';
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });

  await page.getByRole('button', { name: 'Search Flights' }).click();
  await page.waitForTimeout(8000);
  console.log('url after search', page.url());
  const bodyText = await page.locator('body').textContent();
  console.log(bodyText?.slice(0, 2000));
  await browser.close();
})();
