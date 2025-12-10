import {test,expect} from '@playwright/test';

test('verify home page',async({page})=>{

await page.goto('https://www.demoblaze.com/');

const Ptitle=await page.title();
console.log(Ptitle);
await expect.soft(page).toHaveTitle('STORE');

const PURL=await page.url();

console.log(PURL);

await expect.soft(page).toHaveURL('https://www.demoblaze.com/');

await page.close();

});