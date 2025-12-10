import {test} from '@playwright/test'

test('multi locator verification',async({page})=>{

await page.goto('https://www.demoblaze.com/index.html');

await page.waitForSelector("//div[@id='tbodyid']/div//h4/a");

const link=await page.$$("//div[@id='tbodyid']/div//h4/a");

for(const links of link){

    const li=await links.textContent();
    console.log(li);
}

});