# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: producttest.spec.js >> Test case to add product from Home page
- Location: tests\producttest.spec.js:5:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /prod\.html\?idp_=1/
Error: Test timeout of 30000ms exceeded.

Call log:
  - Expect "toHaveURL" with timeout 5000ms

```

# Test source

```ts
  1  | import { expect } from '@playwright/test';
  2  | export class Productpage{
  3  |     constructor(page){
  4  |         this.page=page
  5  |         this.productlink=page.getByRole('link', { name: 'Samsung galaxy s6', exact: true,});
  6  |         this.addtocartbutton=page.locator('//a[text()="Add to cart"]')
  7  | 
  8  |     }
  9  |     async addtocartfromhomepage(){
  10 |         await this.productlink.click()
  11 |         this.dialogpromise=this.page.waitForEvent('dialog')
  12 |         await this.addtocartbutton.click()
  13 | 
  14 |     }
  15 |     async verifyproductpage(){
> 16 |         await expect(this.page).toHaveURL(/prod\.html\?idp_=1/)
     |                                 ^ Error: expect(page).toHaveURL(expected) failed
  17 |        // await expect(this.page).toHaveURL("/prod\.html\?idp_=1/")
  18 |        
  19 |     }
  20 |     async verifyproductaddedtocart(){
  21 |         const dialog=await this.dialogpromise
  22 |         expect(dialog.message()).toBe('Product added.')
  23 |         await dialog.accept()
  24 | 
  25 |     }
  26 | }
```