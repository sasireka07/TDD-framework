import {Page,Locator,expect} from '@playwright/test';

export class WebCommons{

    page : Page;

    constructor( page : Page){
        this.page = page;
}
//Launch the application and verify the title (optional)
async launchApplication(url : string, expectedTitle? : string){
    await this.page.goto(url);
        if(expectedTitle){
            await expect(this.page).toHaveTitle(expectedTitle);
        }  
    } 

//generate web elements from the locator
async element(locator : string) : Promise<Locator>{
    const element = this.page.locator(locator);
    await expect(element).toBeVisible();
    return element;
}
//scroll to the target element  when the element is  not visible in the window.
  async scrollToElement(locator : string){
    const element = this.page.locator(locator);
    await element.scrollIntoViewIfNeeded();
}
//click on the element
async clickElement(locator : string){
    const element = await this.element(locator); 
await element.click();
}

//method to type the text into textbox
async enterText(locator:string,text:string){
     const element = await this.element(locator);
     await element.clear();
     await element.fill(text);
}

//method to select option from dropdown
async selectOption(locator : string , option:string|number ){
const element = await this.element(locator);
if(typeof option==="string"){
    await  element.selectOption({label:option});
}else{
await  element.selectOption({index:option});
}
}


//checkbox
async selectcheckbox(locator:string,status:boolean){
    const element = await this.element(locator);
    const checked=await element.isChecked();
    if(checked!=status){//T!=F //T              //T!=T//F
        await element.check();
    }
}

//Method to copy the test from web element
async getText(locator:string):Promise<string|null>{
const element = await this.element(locator);
let value:string|null= await element.textContent();
return value;
}

//Method to verify element is visible or not

async elementIsVisble(locator:string){
const element = await this.element(locator);
await expect(element).toBeVisible();
}

//Method to verify element is disapper or not

async elementIsDisappeared(locator:string){
const element = await this.element(locator);
await expect(element).toBeHidden();
}

//Method to uplaod the file

async uploadFile(locator:string,filePath: string){
const element = await this.element(locator);
await element.setInputFiles(filePath);
}
//Method to handle alert

async alert(action: 'accept'| 'dismiss',promptText?:string){
this.page.once('dialog',async dialog=>{
if(action=='accept'){
 await dialog.accept(promptText);
}else{
    await dialog.dismiss();
}
})
}

//method to refresh the page
async refreshPage(){
await this.page.reload();
}

//Method to radioOption 
async radioOption(locator:string,select:string){
    const element = await this.element(locator);
     const selected=await element.isChecked();
    if(!selected){
        await element.click();
    }
}

//Method to take screenshot
async screenshotParticularPage(locator:string,path:string):Promise<void>{
const element = await this.element(locator);
await element.screenshot({path});
}

//Method to take full screeenshot
async fullscreenshot(locator:string,screenshotfile:string):Promise<void>{
const element = await this.element(locator);
await this.page.screenshot({path: "./screenshots/1.png",fullPage:true});
}


//Method for Rightclick
async rightClick(locator:string){
    const element = await this.element(locator);
    await element.click({button: "right"});
}


//Method for Doubleclick
async doubleClick(locator:string){
    const element = await this.element(locator);
    await element.dblclick();
}

//Method for MouseHover
async mouseHover(locator:string){
    const element = await this.element(locator);
    await element.hover();
}


}





