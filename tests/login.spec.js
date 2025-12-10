import { test, expect } from '@playwright/test';
test.only('logn', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("[type='email']").fill("chandini.csh@gmail.com")
    await page.locator("[type='password']").fill("Chandini6*")
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    const titles=await page.locator(".card-body b").allTextContents();
    console.log(titles);
    
});
test.only('Handling child windows',async({page}) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

});
test('@Child windows hadl', async ({browser})=>
 {
    const context = await browser.newContext();
    const page =  await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
 
    const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
   
   ])//new page is opened
   
 
   const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());
 
 })
 
 
 
 
 
 
 
 

