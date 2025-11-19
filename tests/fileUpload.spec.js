import {test} from '@playwright/test';

test('Test file upload',async ({page})=>{
 
await page.goto('https://testautomationpractice.blogspot.com/');

// upload single file

await page.locator('#singleFileInput').setInputFiles('tests/fileuploads/Notes.txt');

await page.waitForTimeout(3000);

// upload multiple files.

await page.locator('#multipleFilesInput').setInputFiles(['tests/fileuploads/image.png','tests/fileuploads/Notes.txt']);


await page.waitForTimeout(3000);



});