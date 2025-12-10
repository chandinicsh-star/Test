import{test} from '@playwright/test';
test('SFLogin1', async ({page}) =>{
    //test.setTimeout(4*60*1000)
    await page.goto("https://login.salesforce.com/");
 
    await page.locator('#username').fill("chandini.csh535@agentforce.com");
    await page.locator('#password').fill("Chandini6*");
    await page.locator('#Login').click();
   
    //await page.waitForTimeout(60000);
    //await page.pause()
     await page.getByRole('button', { name: 'App Launcher' }).click();
  await page.getByRole('combobox', { name: 'Search apps and items...' }).fill('leads');
  await page.getByRole('option', { name: 'Leads' }).click();
  await page.getByRole('button', { name: 'List View', exact: true }).click();
  await page.getByRole('heading', { name: 'Leads Recently Viewed' }).click();
  await page.locator('span').filter({ hasText: 'All Open Leads' }).first().click();
  await page.getByRole('link', { name: 'Jackson Controls' }).click();
  await page.getByRole('button', { name: 'Show more actions' }).click();
  await page.getByRole('menuitem', { name: 'Convert' }).click();
  await page.getByRole('button', { name: 'Convert' }).click();
});
 