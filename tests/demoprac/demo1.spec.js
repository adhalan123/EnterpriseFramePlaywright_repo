import { test, expect } from '@playwright/test';

test('test demo', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/');
    expect(page).toHaveTitle('Practice Software Testing - Toolshop - v5.0');

});