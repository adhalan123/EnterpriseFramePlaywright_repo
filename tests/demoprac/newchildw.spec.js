import {test, expect, chromium} from '@playwright/test';

test( 'check child window', async()=>{

const browser= await chromium.launch();
const context=await browser.newContext();
const page=await context.newPage();
await page.goto('https://testautomationpractice.blogspot.com/');

const [newPage]=await Promise.all([context.waitForEvent('page'),
      page.locator('#PopUp').click()]);

//await newPage.waitForLoadState();

await newPage.locator("//a[@href='https://seleniumconf.com/register/?utm_medium=Referral&utm_source=selenium.dev&utm_campaign=register']")
.click();

await newPage.close(); 




});