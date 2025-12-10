import { test, expect } from '@playwright/test';

test('test checkbox', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    //single checkbox 
    await page.locator('#sunday').check();

    await expect.soft(await page.locator('#sunday')).toBeChecked();

    await expect.soft(await page.locator('#sunday').isChecked()).toBeTruthy();

    await expect.soft(await page.locator('#monday').isChecked()).toBeFalsy();

    //multiple checkbox

    const checkoboxarray = ['#tuesday', '#wednesday', '#thursday'];

    for (const checklocator of checkoboxarray) {

        await page.locator(checklocator).check();
    };

    await page.waitForTimeout(3000);


    for (const checklocator of checkoboxarray) {
        if (await page.locator(checklocator).isChecked()) {
            await page.locator(checklocator).uncheck();
        }
    };

    await page.waitForTimeout(3000);

});