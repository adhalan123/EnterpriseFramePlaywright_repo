import {test, expect} from '@playwright/test';

test('',async({browser})=>{

const context=await browser.newContext();
const page=await context.newPage();
await page.goto('https://testautomationpractice.blogspot.com/');

//select dropdown

const sDRP= page.locator('#country');

const drpvalue=await sDRP.textContent();

console.log(drpvalue);

await sDRP.selectOption({label:'United States'});

await page.waitForTimeout(3000);

await sDRP.selectOption({index:2});

await page.waitForTimeout(3000);
await sDRP.selectOption({value:'brazil'});

await page.waitForTimeout(4000);

const jpnValue=sDRP.locator('option',{hasText:'Japan'});
const jvalue=await jpnValue.getAttribute('value');
await sDRP.selectOption(jvalue);

await page.waitForTimeout(4000);

await sDRP.selectOption('France');

await page.waitForTimeout(3000);





});