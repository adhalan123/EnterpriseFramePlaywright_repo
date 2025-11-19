import {test} from '@playwright/test';

test('check mouse hover',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');

await page.locator('button.dropbtn').hover();

await page.waitForTimeout(3000);
const hoverOption=await page.locator('.dropdown-content >a:nth-child(1)');
await hoverOption.hover();
await page.waitForTimeout(3000);
await hoverOption.click();

});