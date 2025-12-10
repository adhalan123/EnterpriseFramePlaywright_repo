import {test, chromium, expect} from '@playwright/test';
import { assert } from 'console';

import TestData from 'TestData.json' assert {type:'json'};

test('Testing prac 123', async()=>{
    const browser=await chromium.launch();
    const context=await browser.newContext();
    const page=await context.newPage();

    //go to url and get title and get url and validate ioit with expect

    await page.goto('www.facebook.com');
    const PTitle=await page.title();

    console.log(PTitle);
    
    await expect(page).toHaveTitle('Facebook');

    const PUrl=page.url();

    console.log(PUrl);

    await expect(page).toHaveURL();

    // check multiple check box

    for(let ch of TestData.MultiCheckBox){

        const ch1=page.locator(ch);
        ch1.check();
        if(ch1.isChecked()){
            await ch1.uncheck();
        }
    }

    // check box 

    const FisrCheckbox=page.getByRole('checkbox',{name:'mumbai'});
    await FisrCheckbox.check();

    // check another pune is unchecked and also is mumbai got checked

    await expect(FisrCheckbox).toBeChecked();

    const SecoCheckbox=page.getByRole('checkbox',{name:'pune'});

    expect(SecoCheckbox.isChecked()).toBeFalsy();

    // check multiple checkbox

    
    // check radio button and check assertion

    const Rad1= page.locator('sdfas');

    await Rad1.check();

    expect.soft(Rad1.isChecked()).not.toBeChecked();

    // locators

    const l1=page.locator('zxfsdc');
    const l2=page.getByRole('checkbox', {name:'dfef', has: 'assfa',hasText: 'csdfcs',state:'visible', timeout:3000});
  
    // locator options:

    //has and has text

    page.locator('div',{hasText: 'fwefw', has: page.locator('sdvww', {hasText:'vwefw'})});

    //  hasNot and hasNotText

    page.locator('fdsfas',{hasNotText: 'vsdwdf',hasNot: page.locator('afwf',{hasNotText:'dsfsaf'})});

    // vsible

    page.locator('fsfw', {visible: true});
    page.locator('dssdf', {visible: false});

    //enable , disable, editable

    page.locator('sfsd', {enabled:true, disabled:true, editable: true});

    //timeout

    page.locator('csfa',{timeout:50000});

    // strict

    page.locator('efgwgw', {hasText: 'awfdqaf',strict:true});

  
    // exact

    page.locator('dfvsdwd', {hasText:'wefw', exact: true});

    // checked radio/check box unselected

    page.getByRole('checkbox',{cheked:false});

    page.getByRole('radio',{cheked:true});

    page.getByRole('option', {selected: true});

    page.getByRole('button', {pressed: true});

    page.getByRole('button',{pressed: false});

    page.getByRole('cfsda',{expanded: true});

    page.getByRole('fsdfw', {expanded:false});
    

    // selection from dropdwon

    page.locator('fwfw').selectOption({value:'fsds'});
    page.locator('fwfe').selectOption({label:'sdq'});
    page.locator('fsfw').selectOption({index:4});

    // check use of wait

    page.locator('dfdw').waitFor({state:visible, timeout:5000});
    const Ele=page.waitForSelector('dgetwer', {state: 'visible'});
    (await Ele).click();


    // dialog /alert handler

    page.on('dialog',async dialog=>{

       dialog.accept();
       expect(dialog.type()).toBe('confirm');
       expect(dialog.type()).toBe('Alert')
       dialog.dismiss();
       dialog.accept('sdfwefw');

    });

    // refresh

    page.reload();

    // handle chilod parent window

   await  page.goto('facnjxzc');

   // on click we move to next page

   const [childWindow]= await Promise.all([
   context.waitForEvent('page'),
   page.click() ]
   );

   const ele=childWindow.locator('csddfw');
   await ele.click();

   //move hover

   page.locator('fwew').hover();
   page.locator('fwefew').click();

    // click,rclick,dl click

    page.locator('fswdfw').click();
    page.locator('fewewf').click({button:'right'});
    page.locator('dadqw').dblclick();

    // keyboard and mouse action/drag drop

    const src= page.locator('csfwe');
    const trg=page.locator('fwefw');

    //drg drop

    await src.dragTo(trg);  

    // or
     await src.hover();
     await page.mouse.down();

     await trg.hover();
     await trg.mouse.up();

    //keyboard

    //combine

    await page.keyboard.press('Control+A');
    await page.keyboard.down('A');
    await page.keyboard.up('A');

    // file upload

    page.locator('ewfewf').setInputFiles('ddsbdhjw.txt');
    page.locator('dcfsdf').setInputFiles(['wedwedww','fwefwwdw']);

    //download file

    const [download]=await Promise.all([
     
        page.waitForEvent('download'),
        page.locator('dad').click()
    ]);
    
    await download.saveAs('csdwfwd');

    // handle frame

    const parentFrame=page.frame({name:'parentframe'});

    await parentFrame.locator('fwdfq').click();

    // inner frame

    const childfranme1=await parentFrame.childFrames()[1];

    await childfranme1.locator('dasdd').click();

    //  Hooks

    test.beforeAll('Before Hooks',async()=>{



    });

    test.beforeEach('Before Hooks',async()=>{



    });

    test.afterEach('afterEach',async()=>{


    });

    test.afterAll('afterEach',async()=>{


    });

    test.describe.only('only few some',()=>{

        test('test1',async()=>{})
         test('test2',async()=>{})
    });

    test.describe.skip('only few some',()=>{

        test('test1',async()=>{})
         test('test2',async()=>{})
    });

    test.describe.fixme('only few some',()=>{

        test('test1',async()=>{})
         test('test2',async()=>{})
    });

    // tagging 

    test('test1 @smoke',async()=>{})

    // monitoruiing

    page.on('request', req=>{

        console.log(req.url());
    })

    page.on('response',res=>{

        console.log(res.status());
    })

    // mocking

    page.route('/user.details', route=>{

        route.fulfill({body:'{"name":"aaru"}'})
    });

    page.route('/wdfsd/fdsdds', route=>{

        const res=route.fetch();
        const jso=res.json();
        json.role="admin";
        route.fulfill({body: JSON.stringify(jso)})
    })

    page.waitForLoadState('networkidle');
    page.waitForResponse('dasdas/dasd');

});