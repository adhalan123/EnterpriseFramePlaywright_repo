import {test, expect} from '@playwright/test';

test('radio expect check',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');

//const Mradio=await page.getByRole('radio',{name:'Male'});

const mradio= await page.locator('#male');

await mradio.check();

const mboolean=await mradio.isChecked();

// await Mradio.check();

await expect.soft(mboolean).toBeTruthy();

//const Fradio=await page.getByRole('radio',{name:'Female'});

const fradio=await page.locator('#female').isChecked();

await expect.soft(fradio).toBeFalsy();

await page.waitForTimeout(3000);

});