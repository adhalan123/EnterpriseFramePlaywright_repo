

export class LoginPage{

  constructor(page){
    
    this.page=page;
    this.username=page.locator('#cgdgd');
    this.password=page.locator('#fgfssw');
    this.login=page.getByRole('button',{name:'login'});

  }

  async launchURL(userName, Pass){

    await this.page.goto('facebopok.com');
    await this.username.fill(userName);
    await this.password.fill(Pass);
  }

  async ClickLoginButton(){

    this.login.click();
  }
}




