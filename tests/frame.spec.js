import {test} from '@playwright/test';

test('handle frame elemnts',async({page})=>{

await page.goto('https://practice-automation.com/iframes/', { waitUntil: 'domcontentloaded' });

//get no of frames

const Iframe= await page.frames();
console.log(Iframe.length);


// handle frame element using direct element

const  IFRAME=page.frame({name:'top-iframe'});
await IFRAME.locator("//a[@class='navbar__link']").click();

await page.waitForTimeout(3000);


});