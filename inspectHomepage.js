const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://phptravels.net/', { waitUntil: 'networkidle' });
  console.log('title:', await page.title());
  const count = await page.locator('div:nth-child(5)').count();
  console.log('div:nth-child(5) count:', count);
  const html = await page.locator('div:nth-child(5)').first().evaluate(el => el.outerHTML);
  console.log(html.slice(0, 800));

  const overlays = await page.evaluate(() => {
    const candidates = Array.from(document.querySelectorAll('div, section, dialog'));
    return candidates
      .filter(el => {
        const style = window.getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden' && style.display !== 'none' && (style.position === 'fixed' || style.position === 'absolute' || el.getAttribute('role') === 'dialog');
      })
      .slice(0, 20)
      .map(el => ({
        tag: el.tagName,
        role: el.getAttribute('role'),
        id: el.id,
        class: el.className,
        text: el.innerText.slice(0, 120).replace(/\s+/g, ' ').trim()
      }));
  });
  console.log('visible overlays/dialogs:', overlays);
  await browser.close();
})();
