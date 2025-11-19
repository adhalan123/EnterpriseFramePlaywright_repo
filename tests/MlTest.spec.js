import{test, expect} from '@playwright/test';

test('Test multiple locator funcation',async({page})=>{

await page.goto('https://www.amazon.in/');
const Purl=await page.url();
console.log(Purl);
await expect(page).toHaveURL('https://www.amazon.in/');

const Utitle=await page.title();
console.log(Utitle);

await page.locator('#nav-logo-sprites').screenshot({path:'tests/screenshot/logo.png'});
await page.screenshot({path:'tests/screenshot/ahome.png'});

//multiple elements printing
const Plog=await page.$$('.nav-div >a');

for(const item of Plog){
  
    const PItem=await item.textContent();

    console.log(PItem);

}

//find delents using default playright locator

const Alogo=await page.locator("#nav-logo");

await expect(Alogo).toBeVisible();



await page.getByPlaceholder('Search Amazon.in').fill('Mobile');

const searchButton=await page.locator('#nav-search-submit-button');

await expect.soft(searchButton).toBeVisible();
await expect.soft(searchButton).toBeEnabled();

await searchButton.click();

await page.waitForTimeout(3000);



});