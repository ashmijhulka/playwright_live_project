import {test,expect} from '@playwright/test'
import data from '../utils/logincredentials.json' with {type:'json'}
import { Loginpage } from '../pages/loginpage'
import { Logoutpage } from '../pages/logoutpage'
test('Test case for logout after valid login',async({page})=>{
    const url=data.url
    const validusernamevalue= data.validusername
    const validpasswordvalue=data.validpassword
    const loginpage = new Loginpage(page)
    await loginpage.navigateToUrl(url)
    await loginpage.loginFunction(validusernamevalue,validpasswordvalue)
    await loginpage.verifySuccessLogin(validusernamevalue)
    const logoutpage = new Logoutpage(page)
    await logoutpage.logoutFunction()
    await logoutpage.verifySuccessLogout()

})
