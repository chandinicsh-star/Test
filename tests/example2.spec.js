import {test,expect} from '@playwright/test';

test.only("calender", async({page}) => {
    const calYear="2027";
    const calDay="15";
    const calMonth='6';
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator(".react-date-picker__inputGroup").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.getByText(calYear).click();
    await page.locator(".react-calendar__year-view__months__month").nth(Number(calMonth)-1).click();
    await page.locator("//abbr[text()='"+calDay+"']").click();



});