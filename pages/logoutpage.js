import { expect } from '@playwright/test'
export class Logoutpage {
    constructor (page){
        this.page=page
        this.logoutlink = page.locator('#logout2')
        this.loginlink = page.locator('#login2')
        this.welcomeuser = page.locator('#nameofuser')

    }

    async logoutFunction(){
        await this.logoutlink.click()
    }
    async verifySuccessLogout(){
        await expect(this.loginlink).toBeVisible()
        await expect(this.logoutlink).toBeHidden()
        await expect(this.welcomeuser).toBeHidden()
    }
}
