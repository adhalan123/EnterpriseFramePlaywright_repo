import {test, expect} from '@playwright/test';
import TestData from 'C:/p practice/TestData.json' assert {type:'json'};

test('test2',async ({page})=>{

  await page.goto('https://proleed.academy/exercises/selenium/automation-practice-form-with-radio-button-check-boxes-and-drop-down.php');
  const Ptitle=await page.title();
  const PURL=await page.url();
  console.log(Ptitle);
  console.log(PURL);

  await expect(page).toHaveTitle(TestData.pageInfo.PageTitle);
  await expect (page).toHaveURL(TestData.pageInfo.PageURL);


  //assert for page title and page url
 console.log(TestData.pageInfo.PageTitle);
 console.log(TestData.pageInfo.PageURL);
 
 // select option from select dropdown

  await page.locator('#prefix').selectOption({value:'mr.'});

  await page.waitForTimeout(3000);

  await page.locator('#prefix').selectOption({index:2})

  await page.waitForTimeout(3000);

  await page.locator('#prefix').selectOption({label:'Ms.'})

  await page.waitForTimeout(3000);

  //check input box and pass values to it.

  const FName=page.getByPlaceholder('First Name');

  await expect(FName).toBeEmpty();
  await expect(FName).toBeEnabled();
  await expect(FName).toBeEditable();

  FName.fill(TestData.FirstName);

  const PensionBtn=page.locator('#pension');
  expect(PensionBtn.isChecked).toBeTruthy()
  await PensionBtn.check();

  // page.once('dialog',async dialog=>{
    
  //   dialog.accept('aaru');

  // })

  // await page.waitForSelector('#elementhidden',{state:'visible'});

  // await page.locator('#elemnt').waitFor({state: 'visible'});

  //
});