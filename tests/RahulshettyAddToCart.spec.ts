import { test, expect } from '@playwright/test';

test('login successfully and verify title', async ({ page }, testInfo) => {
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

  await expect(page).toHaveTitle(/Let's Shop/i);
  await expect(page.getByRole('textbox', { name: 'email@example.com' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'enter your passsword' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled();

  await page.getByRole('textbox', { name: 'email@example.com' }).click();
  await page.getByRole('textbox', { name: 'email@example.com' }).fill('mra1@gmail.com');
  await page.getByRole('textbox', { name: 'enter your passsword' }).click();
  await page.getByRole('textbox', { name: 'enter your passsword' }).fill('Ram@12345');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText(/Products|Shop/i)).toBeVisible();
  await expect(page.getByRole('button', { name: /Add To Cart/i }).first()).toBeVisible();
  await expect(page.getByRole('button', { name: /Add To Cart/i }).nth(1)).toBeVisible();
  await expect(page.getByRole('button', { name: /Add To Cart/i }).nth(2)).toBeVisible();

  await page.getByRole('button', { name: /Add To Cart/i }).first().click();
  await page.getByRole('button', { name: /Add To Cart/i }).nth(1).click();
  await page.getByRole('button', { name: /Add To Cart/i }).nth(2).click();

  await expect(page.getByRole('button', { name: /View/i }).nth(2)).toBeVisible();
  await page.getByRole('button', { name: /View/i }).nth(2).click();
  await expect(page.locator('button[routerlink="/dashboard/cart"]')).toBeVisible();
  await page.locator('button[routerlink="/dashboard/cart"]').click();

  await expect(page.getByRole('button', { name: /Checkout/i })).toBeVisible();
  await page.getByRole('button', { name: /Checkout/i }).click();

  const screenshotPath = testInfo.outputPath('cart-checkout.png');
  await page.screenshot({ path: screenshotPath, fullPage: true });
  await testInfo.attach('checkout-screenshot', {
    path: screenshotPath,
    contentType: 'image/png',
  });
});