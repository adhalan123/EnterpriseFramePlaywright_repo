import {test, expect} from '@playwright/test';

test('input and radio check test',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');

await page.getByPlaceholder('Enter Name').fill('aarati');

await expect(await page.locator('#email')).toBeEnabled();
await expect(await page.locator('#email')).toBeEditable();
await expect(await page.locator('#email')).toBeVisible();
await expect(await page.locator('#email')).toBeEmpty();

await page.locator('#email').fill('aadd@gamil.com');

const rado=await page.getByRole('radio',{name : 'Male', exact: true});
await rado.check();

await expect(rado).toBeChecked();

//await expect(rado.isChecked()).toBeTruthy();

});