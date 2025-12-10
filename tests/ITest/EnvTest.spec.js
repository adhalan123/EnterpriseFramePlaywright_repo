import {test} from '@playwright/test';
import config from '../../playwright.config.js';


test('TestEnv', async ({page})=>{
 
 await page.goto(config.use.baseURL);
 await page.locator('[name="login"]').fill(config.use.userName);
 await page.locator('[name="pwd"]').fill(config.use.password);
 await page.locator('page.locator(`img[src="/images/nav_login2.gif"]`)').click();
});
