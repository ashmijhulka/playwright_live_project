import {test,expect} from '@playwright/test'
import data from '../utils/logincredentials.json' with {type:'json'}
import { Loginpage } from '../pages/loginpage'
test('Test case for valid login',async({page})=>{
    const url=data.url
    const validusernamevalue= data.validusername
    const validpasswordvalue=data.validpassword
    const loginpage = new Loginpage(page)
    await loginpage.navigateToUrl(url)
    await loginpage.loginFunction(validusernamevalue,validpasswordvalue)
    await loginpage.verifySuccessLogin(validusernamevalue)
  

})

test('Test case for invalid username and valid password',async({page})=>{
    const url=data.url
    const invalidusernamevalue= data.invalidusername
    const validpasswordvalue=data.validpassword
    const loginpage = new Loginpage(page)
    await loginpage.navigateToUrl(url)
    await loginpage.loginFunction(invalidusernamevalue,validpasswordvalue)
    await loginpage.verifyInvalidLogin()
    

})
test('Test case for valid username and invalid password',async({page})=>{
    const url=data.url
    const validusernamevalue= data.validusername
    const invalidpasswordvalue=data.invalidpassword
    const loginpage = new Loginpage(page)
    await loginpage.navigateToUrl(url)
    await loginpage.loginFunction(validusernamevalue,invalidpasswordvalue)
    await loginpage.verifyInvalidLogin()  

})
test('Test case for invalid username and invalid password',async({page})=>{
    const url=data.url
    const invalidusernamevalue= data.invalidusername
    const invalidpasswordvalue=data.invalidpassword
    const loginpage = new Loginpage(page)
    await loginpage.navigateToUrl(url)
    await loginpage.loginFunction(invalidusernamevalue,invalidpasswordvalue)
    await loginpage.verifyInvalidLogin()  

})