import { expect } from '@playwright/test'
export class Loginpage {
    constructor (page){
        this.page=page
        this.loginusername=page.locator('#loginusername')
        this.loginpassword=page.locator('#loginpassword')
        this.loginbutton = page.locator('//button[text()="Log in"]')

    }

     async navigateToUrl(url){
        await this.page.goto(url)
        await this.page.locator('#login2').click()
    }
    async loginFunction(loginusernamevalue,loginpasswordvalue){
        await this.loginusername.type(loginusernamevalue)
        await this.loginpassword.type(loginpasswordvalue)
        await this.loginbutton.click()
       
    }
    async verifySuccessLogin(loginusernamevalue){
        await expect(this.page.locator('#nameofuser')).toHaveText('Welcome ' + loginusernamevalue)
    }
        
     
        
    async verifyInvalidLogin(){
        const dialogpromise=this.page.waitForEvent('dialog')
        await this.loginbutton.click()
        const dialog=await dialogpromise
        expect(dialog.message()).toBe('Wrong password.')
        await dialog.accept()
    }
}