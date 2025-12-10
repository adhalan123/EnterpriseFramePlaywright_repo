import { test, expect } from '@playwright/test';

test('amazom select dropdown actions', async ({ page }) => {
    await page.goto('https://www.amazon.in/');

    // perform action and assertions on dropdown. 

    //print all options drop dropdown

    const DRPAmo = page.locator('#searchDropdownBox');

   // await DRPAmo.locator('option', { hasText: 'Amazon Pharmacy' }).waitFor({ state: 'visible', timeout: 5000 });

    const DrpText = await DRPAmo.textContent();

    console.log(DrpText);

    const expectedOptions =[
  'All Categories',
  'Alexa Skills',
  'Amazon Devices'
];
    
    
    const DrpTextArray = await DRPAmo.locator('option').allTextContents();
    console.log(DrpTextArray);

  // await expect.soft(expectedOptions).toEqual(DrpTextArray);
     await expect.soft(DrpTextArray).toEqual(expect.arrayContaining(expectedOptions));





});