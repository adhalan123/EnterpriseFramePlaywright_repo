import {test, expect} from '@playwright/test';

import { LoginPage } from '../../Pages/Login';

import{loginFlow} from '../../Pages/flows/LoginFlow.js'

import TestData from 'C:/p practice/TestData.json' assert {type:'json'};



test('login test', async({page})=>{

const loginPage= new LoginPage(page);
const loginPageFlow= new loginFlow(page);

await loginPageFlow.launchURL(TestData.pageInfo.PageTitle, TestData.FirstName);
await loginPageFlow.ClickLoginButton();
await expect (loginPage.username).toBeVisible();


})