import{test, chromium, expect} from '@playwright/test';

test('handle child window', async()=>{
 
const browser= await chromium.launch();
const context= await browser.newContext();
const page= await context.newPage();

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

const newPage = await Promise.all([
    context.waitForEvent('page'), // 👈 must come first
    page.locator("//a[@href='http://www.orangehrm.com']").click() // 👈 then trigger
  ]);

  // Step 2: Wait for the child tab to load
  await newPage.waitForLoadState();

  // Step 3: Log title or perform assertions
  console.log('Child Window Title:', await newPage.title());
  console.log('Child URL:', await newPage.url());

  // (Optional) assert something on child page
  await expect(newPage).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM');
})