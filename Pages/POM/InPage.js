export class InPage {

   constructor(page){
   
    this.page=page;
    this.UserName= page.locator();
    this.PassWord= page.locator();
    this.Submit= page.locator('csdfs');
  }

}