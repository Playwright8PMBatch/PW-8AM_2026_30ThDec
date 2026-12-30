import {test, expect} from '@playwright/test';
import process from 'node:process';

test('Verify the env data', async ({page}) => {
    console.log('USERNAME:', process.env.ORANGE_USERNAME);
    console.log('PASSWORD:', process.env.PASSWORD);
});

test("Orange HRM Login STorage State", async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    
    await page.getByPlaceholder('Username').fill(process.env.ORANGE_USERNAME);
    await page.getByPlaceholder('Password').fill(process.env.PASSWORD);
    await page.getByRole('button', {name:'Login'}).click()
    console.log('USERNAME:', process.env.ORANGE_USERNAME);
    console.log('PASSWORD:', process.env.PASSWORD);

    await page.context().storageState({path:'auth.json'});
});

test("TC001_Varify the Admin & User dashboard", async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    // click on Admin User Dashboard
    await page.getByRole('link', {name: 'Admin', exact: true}).click();
    await expect(page.getByRole('heading',{name:'Admin', exact: true})).toBeVisible();  
});

test("TC002_Varify the PIM", async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    // click on PIM
    await page.getByRole('link', {name: 'PIM'}).click();
    await expect(page.getByRole('heading', {name:'PIM',exact: true})).toBeVisible();  
});

test("TC003_Varify the Leave", async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    // click on 
    await page.getByRole('link',{name: 'Leave', exact: true}).click();
    await expect(page.getByRole('heading', {name:'Leave',exact: true})).toBeVisible();  
});

test("TC004_Varify the Time", async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    // click on 
    await page.getByRole('link', {name:'Time',exact: true}).click();
    await expect(page.getByRole('heading', {name:'Time',exact: true})).toBeVisible();  
});

