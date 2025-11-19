import {test, expect} from '@playwright/test';

test('locator testing',async({browser})=>{

const context=await browser.newContext();
const page=await context.newPage();
await page.goto('https://www.demoblaze.com/index.html')


 const products = await page.$$("//div[@id='tbodyid']//h4/a")

 for (const product of products) {
        const prodName = await product.textContent();
        console.log(prodName);
    }

await page.close();

//await page.waitForTimeout(5000);


});