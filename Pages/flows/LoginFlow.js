import { LoginPage } from "../Login";

const LoginPageFlow = new LoginPage();

export class loginFlow{
   
   
    async launchURL(userName, Pass){
    await LoginPageFlow.page.goto('facebopok.com');
    await LoginPageFlow.username.fill(userName);
    await LoginPageFlow.password.fill(Pass);
   }

   async ClickLoginButton(){

     LoginPageFlow.login.click();
  }




}