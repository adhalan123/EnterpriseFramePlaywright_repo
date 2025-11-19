import { test, expect } from '@playwright/test';

test('test codegen', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await expect(await page.getByRole('link', { name: 'Log in' })).toBeVisible();
  await page.getByRole('link', { name: 'Log in' }).click();
  await expect(await page.locator('#loginusername')).toBeVisible();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('aaru');
  await page.locator('#loginpassword').click();
  await page.locator('#loginpassword').fill('dhalange');
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Log in' }).click();
});