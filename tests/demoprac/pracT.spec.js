import {test, expect} from '@playwright/test';

test('test practice',async({page})=>{
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  
  const ptitle=await page.title();
  const titleURL=await page.url();
  console.log(ptitle);
  console.log(titleURL);
  await page.screenshot({path:'tests/screenshot/f1.png', fullpage:true});
  await expect(page).toHaveTitle('OrangeHRM');
  await expect(page).toHaveTitle('');
});