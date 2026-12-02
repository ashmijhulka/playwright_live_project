# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: logintest.spec.js >> Test case for valid login
- Location: tests\logintest.spec.js:4:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('#nameofuser')
Expected: "Welcome Atestuser14"
Error: Test ended.

Call log:
  - Expect "toHaveText" locator('#nameofuser') with timeout 5000ms
  - waiting for locator('#nameofuser')

```

# Test source

```ts
  1  | import { expect } from '@playwright/test'
  2  | export class Loginpage {
  3  |     constructor (page){
  4  |         this.page=page
  5  |         this.loginusername=page.locator('#loginusername')
  6  |         this.loginpassword=page.locator('#loginpassword')
  7  |         this.loginbutton = page.locator('//button[text()="Log in"]')
  8  | 
  9  |     }
  10 | 
  11 |      async naviagateToUrl(url){
  12 |         await this.page.goto(url)
  13 |         await this.page.locator('#login2').click()
  14 |     }
  15 |     async loginFunction(loginusernamevalue,loginpasswordvalue){
  16 |         await this.loginusername.type(loginusernamevalue)
  17 |         await this.loginpassword.type(loginpasswordvalue)
  18 |         await this.loginbutton.click()
  19 | 
  20 | 
  21 |     }
  22 |     async verifySuccessLogin(loginusernamevalue){
  23 |      // await expect( this.page.locator('#nameofuser')).toHaveText('Welcome'+ loginusernamevalue)
> 24 |      await expect(this.page.locator('#nameofuser')).toHaveText('Welcome ' + loginusernamevalue)
     |                                                     ^ Error: expect(locator).toHaveText(expected) failed
  25 |     }
  26 | }
```