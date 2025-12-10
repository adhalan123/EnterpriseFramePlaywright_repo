import {test} from '@playwright/test';

test('test auto suggestion drp', async({page})=>{

await page.goto('https://www.amazon.in/');
const search=await page.getByPlaceholder('Search Amazon.in');

await search.fill('mobile');

await page.waitForTimeout(3000);

// Get all suggestion options having role='button'
const searchOption = page.locator('.s-suggestion-ellipsis-direction');

// Wait for at least one option to appear
// await searchOption.first().waitFor({ state: 'visible', timeout: 5000 });

// Get text of all suggestions
const textOptions = (await searchOption.allTextContents());

console.log(textOptions);

}

);