import {test,expect} from '@playwright/test';

test('assert test',async({page})=>{

await page.goto('https://www.demoblaze.com/');

await expect(page).toHaveTitle('STORE');
await expect(page).toHaveURL('https://www.demoblaze.com/');

await expect(page).not.toHaveURL('https://www.demoblaze.c');

await expect(page.locator('#nava')).toBeVisible();

await page.locator('#login2').click();

const user=page.locator('#loginusername');

await expect(user).toBeEnabled();

await expect(user).toBeEmpty();

await expect(user).toBeEditable();

await user.fill('pavan');

await expect (page.locator("//button[text()='Log in']")).toBeEnabled();

const log= page.locator("//button[text()='Log in'")


await expect(log).toHaveText('Log in');

await expect(log).toContainText('Log');

await page.locator("//button[text()='Log in']").click();

})