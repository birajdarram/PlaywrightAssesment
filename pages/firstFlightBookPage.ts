import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  page.on('popup', async popup => {
    await popup.close().catch(() => {});
  });
  page.on('dialog', async dialog => {
    await dialog.accept().catch(() => {});
  });

  await page.goto('https://phptravels.net/');
  await page.goto('https://phptravels.net/flights');
  await page.getByRole('button', { name: 'I Understand & Continue' }).click({ timeout: 5000 }).catch(() => {});
  await page.goto('https://phptravels.net/flights/nyc/lax/oneway/economy/08-07-2026/1/0/0');
  await page.goto('https://phptravels.net/flights/booking/dfb18f2cc4bed4ff');
  await page.getByRole('combobox').first().selectOption('Mr');
  const firstNameInput = page.getByRole('textbox', { name: 'Enter First Name' });
  const lastNameInput = page.getByRole('textbox', { name: 'Enter Last Name' });
  const emailInput = page.getByRole('textbox', { name: 'Enter Email' });
  const passportInput = page.getByRole('textbox', { name: '- 15 Numbers' });
  await firstNameInput.click();
  await firstNameInput.fill('ram');
  await lastNameInput.click();
  await lastNameInput.fill('abc');
  await emailInput.click();
  await emailInput.fill('ram@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Phone Number' }).click();
  await page.getByRole('textbox', { name: 'Enter Phone Number' }).fill('12345678');
  await page.getByRole('combobox').nth(3).selectOption('IN');
  await passportInput.click();
  await passportInput.fill('123456');

  await expect(firstNameInput).toHaveValue('ram');
  await expect(lastNameInput).toHaveValue('abc');
  await expect(emailInput).toHaveValue('ram@gmail.com');
  await expect(passportInput).toHaveValue('123456');
  await page.locator('.w-full.border.rounded-lg.p-2.pb-2.transition-all.duration-200.cursor-pointer.hover\\:border-primary-500.hover\\:bg-slate-50.border-gray-200 > .flex.items-center.justify-between > .flex.items-center.flex-1 > .radio-container > .radio-custom').first().click();
  await page.locator('.pt-6 > .checkbox-item > .checkbox-container > .checkbox-custom > .material-symbols-outlined').click();
  await page.getByRole('button', { name: 'lock Confirm Booking' }).click();
  await page.goto('https://phptravels.net/');
});