import {test, chromium} from '@playwright/test';

test('test 1', async ()=>{

    const browser=await chromium.launch();
    const context =await browser.newContext();
    const page=await context.newPage();
    
    page.setDefaultTimeout(6000);
    await page.goto('https://www.facebook.com/');

    console.log(await page.title());

});