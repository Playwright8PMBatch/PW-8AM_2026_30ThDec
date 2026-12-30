import {test,expect} from '@playwright/test'

test('Login Functionality @sanity',async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder('Username').fill(process.env.ORANGE_USERNAME);
    await page.getByPlaceholder('Password').fill(process.env.PASSWORD);
    await page.getByRole('button', {name:'Login'}).click()
    console.log('USERNAME:', process.env.ORANGE_USERNAME);
    console.log('PASSWORD:', process.env.PASSWORD);
});

test('Login Functionality',{tag:'@smoke'},async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder('Username').fill(process.env.ORANGE_USERNAME);
    await page.getByPlaceholder('Password').fill(process.env.PASSWORD);
    await page.getByRole('button', {name:'Login'}).click()
    console.log('USERNAME:', process.env.ORANGE_USERNAME);
    console.log('PASSWORD:', process.env.PASSWORD);
});
