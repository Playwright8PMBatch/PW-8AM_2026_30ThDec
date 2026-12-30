//Fixtures:
import {expect, chromium} from '@playwright/test'
import {test} from '../fixtures/customfixtures'

test("without fixture", async ()=>{
    // Launch Browser
    const browser = await chromium.launch({headless:false});
    const context = await browser.newContext(); // cookies
    const page = await context.newPage();   //browser tab

    await page.goto('https://www.amazon.in/');
});

test("with browser  fixture", async ({browser})=>{
    // Launch Browser
    const context = await browser.newContext(); // cookies
    const page = await context.newPage();   //browser tab

    await page.goto('https://www.amazon.in/');
});

test("with context fixture", async ({context})=>{
    // Launch Browser
    const page = await context.newPage();   //browser tab

    await page.goto('https://www.amazon.in/');
});

test("with page fixture", async ({page})=>{
    await page.goto('https://www.amazon.in/');
});

 test.only('Use Custom fixtures', async ({ page, 
                                           loginpage, 
                                           adminconfig, 
                                           admincorporatebrand,
                                           adminjobManage }) => {
    await loginpage.naviagte();
    await loginpage.enterLoginDetails();
    await loginpage.getPageUrl();

    // admin config
    await adminconfig.getPageTitle();

    await admincorporatebrand.getPageUrl();

    await adminjobManage.openAddJob();

    await page.waitForTimeout(6000);
  })