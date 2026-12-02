import { expect } from '@playwright/test';
export class Productpage{
    constructor(page){
        this.page=page
        this.productlink=page.getByRole('link', { name: 'Samsung galaxy s6', exact: true,});
        this.phonecategorylink=page.locator('//a[text()="Phones"]')
        this.monitorcategorylink=page.locator('//a[text()="Monitors"]')
        this.nokiaproductlink=page.locator('//a[text()="Nokia lumia 1520"]')
        this.applemonitorlink=page.locator('//a[text()="Apple monitor 24"]')
        this.addtocartbutton = page.getByRole('link', { name: 'Add to cart' })
        this.opencartlink=page.locator('#cartur')
        this.placeorderbutton=page.locator('//button[text()="Place Order"]')
        this.nameinput    = page.locator('#name')
        this.countryinput = page.locator('#country')
        this.cityinput    = page.locator('#city')
        this.cardinput    = page.locator('#card')
        this.monthinput   = page.locator('#month')
        this.yearinput    = page.locator('#year')
        this.purchasebutton = page.getByRole('button', { name: 'Purchase' })

    }
    async addtocartfromhomepage(){
        await this.productlink.click()
        const dialogpromise=this.page.waitForEvent('dialog')
        await this.addtocartbutton.click()
        // Accept the alert right away: an open alert blocks the page and makes later checks hang
        const dialog=await dialogpromise
        this.dialogmessage=dialog.message()
        await dialog.accept()

    }
    async verifyproductpage(){
        await expect(this.page).toHaveURL(/prod\.html\?idp_=1/)
       // await expect(this.page).toHaveURL("/prod\.html\?idp_=1/")
       
    }
    async verifyproductaddedtocart(){
        expect(this.dialogmessage).toBe('Product added.')

    }
    async addProductFromPhones(){
        await this.phonecategorylink.click()
        await this.nokiaproductlink.click()
        const dialogpromise=this.page.waitForEvent('dialog')
        await this.addtocartbutton.click()
        const dialog=await dialogpromise
        this.dialogmessage=dialog.message()
        await dialog.accept()

    }

    async addproductfrommonitors(){
        await this.monitorcategorylink.click()
        await this.applemonitorlink.click()
        const dialogpromise=this.page.waitForEvent('dialog')
        await this.addtocartbutton.click()
        const dialog=await dialogpromise
        this.dialogmessage=dialog.message()
        await dialog.accept()

    }

    async openCart(){
        await this.opencartlink.click()
        await this.placeorderbutton.click()
    }
    async fillorderdetails(name, country, city, card, month, year){
    await this.nameinput.fill(name)
    await this.countryinput.fill(country)
    await this.cityinput.fill(city)
    await this.cardinput.fill(card)
    await this.monthinput.fill(month)
    await this.yearinput.fill(year)
    await this.purchasebutton.click()
}
    async verifypurchase(){
        await expect(this.page.getByText('Thank you for your purchase!')).toBeVisible()
        await this.page.getByRole('button', { name: 'OK' }).click()
    }
}