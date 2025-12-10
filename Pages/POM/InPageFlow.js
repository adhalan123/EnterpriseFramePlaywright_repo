import { InPage } from "./InPage";


export class InFlowPage{

  constructor(page) {
    this.page=page;
    this.inPage=new InPage(page);
  }

  async loginPage(){
   
    await this.inPage.UserName('aaru');
    await this.inPage.PassWord('dasdad');

  }

  async ClickSubmitBtn(){
   
    await this.inPage.Submit();

  }


}