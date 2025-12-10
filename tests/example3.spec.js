import { test, expect } from '@playwright/test';
test.only("popupValidation",async({page}) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
   // page.goto("https://google.com");
   // page.goBack();
   // page.goForward();
   await expect(page.locator("#displayed-text")).toBeVisible();
   await page.locator("#hide-textbox").click();
     await expect(page.locator("#displayed-text")).toBeHidden();


});