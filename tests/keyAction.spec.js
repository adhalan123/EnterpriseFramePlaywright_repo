import{test} from '@playwright/test';

test('keyborad actions',async ({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');

const src=await page.locator('#field1');
const trg=await page.locator('#field2');

// ctr+A // Ctrl+c
await src.click();
await page.keyboard.press('Control+A');
await page.keyboard.press('Control+C');

// Ctr+v
await trg.click();
await page.keyboard.press('Control+V');

await page.waitForTimeout(3000);



});