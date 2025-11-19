import { test, expect } from '@playwright/test';

let page;

test.beforeAll(async () => {
    console.log('This is beforeAll');
});

test.afterAll(async () => {
    console.log('This is afterAll');
});

test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForTimeout(3000);
    console.log('This is beforeEach');
});

test.afterEach(async () => {
    await page.locator('.oxd-userdropdown-tab').click();
    await page.locator('.oxd-dropdown-menu >li:nth-child(4)').click();
    console.log('This is afterEach');
});
test.describe.only('Group 1 Tests', async () => {
    test('grab title', async () => {
        const ptitle = await page.title();
        console.log(ptitle);
        await expect(ptitle).toBe('OrangeHRM');
    });
});

test.describe.skip('Group 2 Tests', async () => {
    test('grab url', async () => {
        const pURL = await page.url();
        console.log(pURL);
        await expect(pURL).toBe('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    });
});


