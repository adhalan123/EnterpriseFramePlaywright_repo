import {test,expect} from '@playwright/test'

test('login test',async({context})=>{

const page=await context.newPage();
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

const title=await page.title();
await page.screenshot({path:'tests/screenshot/firstss1.png'})
console.log(title);
await expect.soft(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");

await page.goto("https://www.facebook.com/");
const ti1=await page.title();
await console.log(ti1);
await page.screenshot({path:'tests/screenshot/firstss2.png'})

});

test('login test facebook',async({context})=>{

const page=await context.newPage();
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

const title=await page.title();
await page.screenshot({path:'tests/screenshot/firstss1.png'})
console.log(title);
await expect.soft(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");

await page.goto("https://www.facebook.com/");
const ti1=await page.title();
console.log(ti1);
await page.screenshot({path:'tests/screenshot/firstss2.png'})

});

