import {test, expect} from '@playwright/test';

test('API Get request', async ({request})=>{

 const response=await request.get('https://enterprise360-qa-api.aws73521.easn.morningstar.com/e360/v1/compliance/client-reports/ZjE2Y2QzNGQtYjFiZC00NTVmLWEzOGItNmFlYzdhMDAwZjZm');
 console.log(response);
});