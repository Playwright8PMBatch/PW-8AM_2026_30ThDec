import {test, expect} from '@playwright/test';
import process from 'node:process';

test.beforeAll(()=>{
    console.log("Before All Test Execution")
});

test.beforeEach(async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder('Username').fill(process.env.ORANGE_USERNAME);
    await page.getByPlaceholder('Password').fill(process.env.PASSWORD);
    await page.getByRole('button', {name:'Login'}).click()
    console.log('USERNAME:', process.env.ORANGE_USERNAME);
    console.log('PASSWORD:', process.env.PASSWORD);
});

test.afterEach(async({page})=>{
    // logout functionality
    await page.locator('.oxd-userdropdown-tab').click();
    await page.getByText('Logout').click();

});

test.afterAll(()=>{
    console.log("After all Test Execution")
})

test.describe("Validate ornage HRM Pages", ()=>{
    test('TC01_Verify the env data', async ({page}) => {
    console.log('USERNAME:', process.env.ORANGE_USERNAME);
    console.log('PASSWORD:', process.env.PASSWORD);
    });

    test("TC02_Orange HRM Login STorage State", async({page})=>{    
    await page.context().storageState({path:'auth.json'});
    });

    test("TC03_Varify the Admin & User dashboard", async({page})=>{
    // click on Admin User Dashboard
    await page.getByRole('link', {name: 'Admin', exact: true}).click();
    await expect(page.getByRole('heading',{name:'Admin', exact: true})).toBeVisible();  
    });

    test("TC004_Varify the PIM", async({page})=>{
    // click on PIM
    await page.getByRole('link', {name: 'PIM'}).click();
    await expect(page.getByRole('heading', {name:'PIM',exact: true})).toBeVisible();  
    });

    test("TC005_Varify the Leave", async({page})=>{
    // click on 
    await page.getByRole('link',{name: 'Leave', exact: true}).click();
    await expect(page.getByRole('heading', {name:'Leave',exact: true})).toBeVisible();  
    });

    test("TC006_Varify the Time", async({page})=>{
    // click on 
    await page.getByRole('link', {name:'Time',exact: true}).click();
    await expect(page.getByRole('heading', {name:'Time',exact: true})).toBeVisible();  
    });

});

test.describe("validate PIm page", ()=>{
    test("validate EMp Name Field", async({page})=>{

    })
})












