import {test, expect} from '@playwright/test';

test('test titlke and pre parctice', async ({page})=>{

await page.goto('https://www.demoblaze.com/');
const ptitle=await page.title();
console.log('title of page:',ptitle);

await expect(page).toHaveTitle("STORE");

const Purl=await page.url();

console.log("pageURL: ",Purl);

await expect(page).toHaveURL("https://www.demoblaze.com");

await page.close();

});