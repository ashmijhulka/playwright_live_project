import{test,expect} from '@playwright/test'
import data from '..//utils/logincredentials.json' with {type:'json'}
import { Loginpage } from '../pages/loginpage'
import { Productpage } from '../pages/productpage'
test('Test case to add product from Home page',async({page})=>{
    const url=data.url
    const validusernamevalue= data.validusername
    const validpasswordvalue=data.validpassword
    const loginpage = new Loginpage(page)
    await loginpage.navigateToUrl(url)
    await loginpage.loginFunction(validusernamevalue,validpasswordvalue)
    await loginpage.verifySuccessLogin(validusernamevalue)
    const productpage=new Productpage(page)
    await productpage.addtocartfromhomepage()
    await productpage.verifyproductpage()
    await productpage.verifyproductaddedtocart()



})
test('Test case to purchase product under phones',async({page})=>{
    const url=data.url
    const validusernamevalue= data.validusername
    const validpasswordvalue=data.validpassword
    const name=data.name
    const country=data.country
    const city=data.city
    const creditcard=data.creditcard
    const month=data.month
    const year=data.year
    const loginpage = new Loginpage(page)
    await loginpage.navigateToUrl(url)
    await loginpage.loginFunction(validusernamevalue,validpasswordvalue)
    await loginpage.verifySuccessLogin(validusernamevalue)
    const productpage=new Productpage(page)
    await productpage.addProductFromPhones()
    await productpage.verifyproductaddedtocart()
    await productpage.openCart()
    await productpage.fillorderdetails(name, country, city, creditcard, month, year)
    await productpage.verifypurchase()
    



})
test('Test case to purchase product under monitors',async({page})=>{
    const url=data.url
    const validusernamevalue= data.validusername
    const validpasswordvalue=data.validpassword
    const name=data.name
    const country=data.country
    const city=data.city
    const creditcard=data.creditcard
    const month=data.month
    const year=data.year
    const loginpage = new Loginpage(page)
    await loginpage.navigateToUrl(url)
    await loginpage.loginFunction(validusernamevalue,validpasswordvalue)
    await loginpage.verifySuccessLogin(validusernamevalue)
    const productpage=new Productpage(page)
    await productpage.addproductfrommonitors()
    await productpage.verifyproductaddedtocart()
    await productpage.openCart()
    await productpage.fillorderdetails(name, country, city, creditcard, month, year)
    await productpage.verifypurchase()
    
})