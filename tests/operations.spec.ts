import {test,expect} from'@playwright/test'

test("Mouse Over on eletronics", async({page})=>{
    await page.goto('https://demowebshop.tricentis.com');

    // mouse hover and click()
    await page.getByRole('link', {name: 'Computers'}).hover({timeout:5000});
     await page.getByRole('link', {name: 'Notebooks'}).waitFor({state:'visible'});
    await page.getByRole('link', {name: 'Notebooks'}).click({timeout:5000});   //left click 

    // double click and rightclick
    await page.getByRole('link', {name: 'Books'}).dblclick();
    await page.getByRole('link', {name: 'Books'}).click({button: 'right'});
});