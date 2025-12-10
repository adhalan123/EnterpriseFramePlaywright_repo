import {test, expect} from '@playwright/test';
import { InPage } from './InPage';
import { InFlowPage } from './InPageFlow';

test ('login test', async({page})=>{

const inPageforTest= new InPage(page);
const inPageFlowTest= new InFlowPage(page);


await inPageFlowTest.loginPage();
await inPageFlowTest.ClickSubmitBtn();
await expect(inPageforTest.UserName).toBeVisible();
await expect(inPageFlowTest.inPage.UserName).toBeVisible();

})