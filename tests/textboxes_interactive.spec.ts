import {test, expect} from '@playwright/test'

test("interactive text boxes | input |searchboxes", async({page})=>{
    await page.goto('https://demowebshop.tricentis.com');

    // click on Register hyperlink
    await page.getByRole('link',{name: 'Register'}).click()

    // Enter Regisration details
    // approach 1: verify title
    let regpage = page.getByRole('heading', {name: 'Register'});
    await expect(regpage).toBeVisible();

    // approach 2: verify title
    await expect(page.getByRole('heading', {name: 'Register'})).toBeVisible();

    await page.getByRole('radio', {name:'Female'}).click();

    // verify radio button is selected or not
    await expect(page.getByRole('radio', {name:'Female'})).toBeChecked();

    await page.getByLabel('First name:').fill("Anusha");
    await page.getByLabel('Last name:').fill("Anusha");
    await page.getByLabel('Email:').fill('anu@nextit.com');
    await page.getByLabel('Password:', {exact: true}).fill('anu@nextit.com');
    await page.getByLabel('Confirm password:').fill('anu@nextit.com');


    await page.getByRole('button', {name:'Register'}).click();
});


test("checkboxes operations", async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/checkboxes');

    await expect(page.getByRole('heading', {name: 'Checkboxes'})).toBeVisible();

    await page.locator('[type="checkbox"]').first().check();
    await page.locator('[type="checkbox"]').nth(1).check();

    // select checkboxes are slected or not:
    await expect(page.locator('[type="checkbox"]').first()).toBeChecked();
    await expect(page.locator('[type="checkbox"]').nth(1)).toBeChecked();
})