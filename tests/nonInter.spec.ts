import {test,expect} from '@playwright/test'

test('Non Interactive htnml tags Examples:', async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();

    await page.getByText('PIM').click();
// search dropdowns
    await page.getByPlaceholder('Type for hints...').first().fill('a');
    await page.getByText('A8DCo 4Ys 010Z').click();

    await page.waitForTimeout(5000);

});

test.only('Non Interactive custom table:', async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();

    await page.getByText('PIM').click();
// custom table
    const table = page.locator('[role="table"]');
    const thead = table.locator('.oxd-table-header');
    const tbody = table.locator('.oxd-table-body');
    const rows =  tbody.locator('[role="row"]');

    await page.waitForTimeout(3000);
    await page.mouse.wheel(0,500)  // scroll down
    // await page.mouse.wheel(0,-100)  // scroll up
    // await page.mouse.wheel(100,0)  // scroll right
    // await page.mouse.wheel(100,0)  // scroll left

    console.log(await rows.count());
    await page.waitForTimeout(5000);

});