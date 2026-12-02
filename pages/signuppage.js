import { expect } from "@playwright/test"
export class Signuppage{
    constructor (page){
        this.page=page
        this.username= page.locator('#sign-username')
        this.password=page.locator('#sign-password')
        this.signupbutton=page.locator('//button[text()="Sign up"]')
        this.closebutton =page.locator('#signInModal').getByText('Close')

    }
    async navigateToUrl(url){
        await this.page.goto(url)
        await this.page.locator('#signin2').click()
    }
    
    async signupFunction(usernamevalue,passwordvalue){
        await this.username.type(usernamevalue)
        await this.password.type(passwordvalue)
     
        
    
    }
   async verifySignupsuccess(){
     const dialogPromise = this.page.waitForEvent('dialog')
     await this.signupbutton.click()
     const dialog = await dialogPromise
     expect(dialog.message()).toBe('Sign up successful.')
     await dialog.accept()
    }
    async closeSignUP(){
        await this.closebutton.click()
    }
   
    




}