import {test, expect} from '@playwright/test';

test('test 1',async({page})=>{

    // check title

    await page.goto('www.facebook.com');
    const PT=await page.title();
    console.log(PT);
    await expect(page).toHaveTitle('facebook');

    // check URL

    const PUrl= page.url();
    console.log(PUrl);
    await expect(page).toHaveURL('facebook.com');

    // common actions click

    await page.locator('#cbjw').click();

    // fill action
    await page.locator('#faga').fill('ferwer');

    // type action

    await page.locator('#sdfsd').type('dfefaw');

    // press keyborad keys

    await page.keyboard.down('Control');
    await page.keyboard.up('Control');

    // combine key
    
    await page.locator('#fgrgr').click();
    await page.keyboard.press('Contro+A')

    // hover over an element

    await page.locator('#sdfse').hover();
    await page.locator('#dfgserg').click();

    // select tag option selection

    await page.locator('#dsfad').selectOption({lable: 'japan'});

    await page.locator('sdsdf').selectOption({value: 'china'});

    await page.locator('sfsdfs').selectOption({index: 5});

    // check checkbox

    await page.getByRole('checkbox',{name: 'male'}).check();

    await expect()




});