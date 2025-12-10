import{test} from'@playwright/test';

test('test right click',async({page})=>{

await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');
const rightBtn=await page.locator("[class='context-menu-one btn btn-neutral']");

await rightBtn.click({button:'right'});

await page.waitForTimeout(3000);

});
