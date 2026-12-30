import {test, expect} from '@playwright/test';
import process from 'node:process';

test.beforeAll(()=>{
    console.log("Before All Test Execution")
});

test.beforeEach(async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
});

test.afterEach(async({page})=>{
    // logout functionality
    await page.locator('.oxd-userdropdown-tab').click();
    await page.getByText('Logout').click();
});

test.afterAll(()=>{
    console.log("After all Test Execution")
})

test.skip('Verify the env data', async ({page}) => {
    console.log('USERNAME:', process.env.ORANGE_USERNAME);
    console.log('PASSWORD:', process.env.PASSWORD);
});

test.only("Orange HRM Login STorage State", async({page})=>{    
    await page.getByPlaceholder('Username').fill(process.env.ORANGE_USERNAME);
    await page.getByPlaceholder('Password').fill(process.env.PASSWORD);
    await page.getByRole('button', {name:'Login'}).click()
    console.log('USERNAME:', process.env.ORANGE_USERNAME);
    console.log('PASSWORD:', process.env.PASSWORD);
    await page.context().storageState({path:'auth.json'});
});

test.fixme("TC001_Varify the Admin & User dashboard", async({page})=>{
    // click on Admin User Dashboard
    await page.getByRole('link', {name: 'Admin', exact: true}).click();
    await expect(page.getByRole('heading',{name:'Admin', exact: true})).toBeVisible();  
});

test.fail("TC002_Varify the PIM", async({page})=>{
    // click on PIM
    await page.getByRole('link', {name: 'PIM'}).click();
    await expect(page.getByRole('heading', {name:'PIM',exact: true})).toBeVisible();  
});

test.slow("TC003_Varify the Leave", async({page})=>{
    await page.getByPlaceholder('Username').fill(process.env.ORANGE_USERNAME);
    await page.getByPlaceholder('Password').fill(process.env.PASSWORD);
    await page.getByRole('button', {name:'Login'}).click()
    console.log('USERNAME:', process.env.ORANGE_USERNAME);
    console.log('PASSWORD:', process.env.PASSWORD);
    // click on 
    await page.getByRole('link',{name: 'Leave', exact: true}).click();
    await expect(page.getByRole('heading', {name:'Leave',exact: true})).toBeVisible();  
});

test.only("TC004_Varify the Time", async({page})=>{
    await page.getByPlaceholder('Username').fill(process.env.ORANGE_USERNAME);
    await page.getByPlaceholder('Password').fill(process.env.PASSWORD);
    await page.getByRole('button', {name:'Login'}).click()
    console.log('USERNAME:', process.env.ORANGE_USERNAME);
    console.log('PASSWORD:', process.env.PASSWORD);
    // click on 
    await page.getByRole('link', {name:'Time',exact: true}).click();
    await expect(page.getByRole('heading', {name:'Time',exact: true})).toBeVisible();  
});

