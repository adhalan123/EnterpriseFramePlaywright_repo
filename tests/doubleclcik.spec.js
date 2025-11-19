import{test} from '@playwright/test';

test('test double click', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
    const dlbBtn= await page.locator("button[ondblclick='myFunction1()']");
    await dlbBtn.dblclick();


    const src= await page.locator('div#draggable');
    const trg= await page.locator('div#droppable');

    // 1st approch

    await src.hover();
    await page.mouse.down();

    await trg.hover();
    await page.mouse.down();

    //2nd approch

    await page.reload();

    await src.dragTo(trg);
});