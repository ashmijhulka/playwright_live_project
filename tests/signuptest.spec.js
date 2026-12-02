import {test,expect} from '@playwright/test'
import { Signuppage } from '../pages/signuppage'
import data from '../utils/logincredentials.json' with {type:'json'}
test('Test case for valid Sign up',async({page})=>{
    const url=data.url
    const usernamevalue=data.validusername+Date.now()
    const passwordvalue=data.validpassword
    const signuppage=new Signuppage(page)
    await signuppage.navigateToUrl(url)
    await  signuppage.signupFunction(usernamevalue,passwordvalue)
    await  signuppage.verifySignupsuccess(page)
})
test('Test case to close sign up',async({page})=>{
    const url=data.url
    const usernamevalue=data.validusername+Date.now()
    const passwordvalue=data.validpassword
    const signuppage=new Signuppage(page)
    await signuppage.navigateToUrl(url)
    await signuppage.signupFunction(usernamevalue,passwordvalue)
    await signuppage.closeSignUP()
 
})
