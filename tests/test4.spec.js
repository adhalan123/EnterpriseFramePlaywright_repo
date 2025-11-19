import {test, expect } from '@playwright/test';

// page.getByRole() to locate by explicit and implicit accessibility attributes.
// page.getByText() to locate by text content.
// page.getByLabel() to locate a form control by associated label's text.
// page.getByPlaceholder() to locate an input by placeholder.
// page.getByAltText() to locate an element, usually image, by its text alternative.
// page.getByTitle() to locate an element by its title attribute.
// page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).

test('test locator built in',async ({page})=>{

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  const logo= await page.getByAltText('company-branding');

   await expect(logo).toBeVisible();

   await page.getByPlaceholder('Username').fill('Admin');
   await page.getByPlaceholder('Password').fill('admin123');

   await page.getByRole('button',{type: 'submit'}).click();

   //await expect(page.getByText('Speedy Gonzales')).toBeVisible();

   const dashbord=await page.locator('.oxd-userdropdown-name').textContent();

   console.log(dashbord);

   await expect(page.getByText(dashbord)).toBeVisible();

   await page.getByRole('link',{name :'My Info'}).click();
   
   await page.locator("//label[normalize-space()='Female']").check();

});