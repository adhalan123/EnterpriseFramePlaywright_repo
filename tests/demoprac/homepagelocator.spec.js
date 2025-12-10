import {test,expect} from '@playwright/test';

test('test locator single',async ({page})=>{

await page.goto('https://www.demoblaze.com/');

//await page.click('id=login2');

await page.locator('id=login2').click();

//await page.locator('#loginusername').fill('pavanol');

await page.fill('#loginusername','pavanol');

// await page.locator('#loginpassword').fill('test@123');

await page.fill('#loginpassword','test@123');

await page.click('//button[text()="Log in"]');
await expect (page.locator('#logout2')).toBeHidden();

});