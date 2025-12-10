import {test,expect} from '@playwright/test';

test('select option test', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');   

const Sdrop=await page.locator('#country');

await Sdrop.selectOption({label:'India'});

await page.waitForTimeout(3000);

await Sdrop.selectOption('United States');

await page.waitForTimeout(3000);

await Sdrop.selectOption({value:'uk'});

await page.waitForTimeout(3000);

await Sdrop.selectOption({index: 5});

await page.waitForTimeout(3000);

// await page.selectOption(Sdrop, {index: 1});


const Sdrop1=page.locator('#country option');

console.log(await Sdrop1.count());

await expect(Sdrop1).toHaveCount(10);

const Sdrop2=page.$$('#country option');

const Lp=(await Sdrop2).length;

await expect(Lp).toBe(10);

//check india is present or not

const optionText=await Sdrop.textContent();

await expect(optionText.includes('India')).toBeTruthy();


});