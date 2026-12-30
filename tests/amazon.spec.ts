import {test, expect} from '@playwright/test'

test('Verify the Amazon page title', async({page})=>{
    await page.goto('https://www.amazon.in/', {waitUntil:'domcontentloaded'});
    await page.waitForTimeout(5000);
    let titleTEXT = await page.title();

    console.log('Amazon title is::', titleTEXT);

    // verify the title of amazon
    expect(titleTEXT).toBe('Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in');
});

test('Verify the Amazon page titlewithout ', async({page})=>{
     await page.goto('https://www.amazon.in/', {waitUntil:'domcontentloaded'});
     
     await page.waitForTimeout(7000);
     
     let titleTEXT = await page.title();

    console.log('Amazon title is::', titleTEXT);

    // verify the title of amazon
    expect(titleTEXT).toBe('Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in');

});

test("Amazon Search Laptops", async({page})=>{
    await page.goto('https://www.amazon.in/');

    await page.getByPlaceholder('Search Amazon.in').fill("Laptops");
    
    await page.getByRole('link', {name:"Today's Deals"}).click();

    await expect(page.getByText("Today's Big Deals")).toBeVisible();

    await page.getByAltText('Black Friday').click();

    await page.getByTestId('product-reviews').first().click();
    
});

test("demo register", async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/register');

    await page.getByLabel('First name:').fill("Anusha");

    await page.getByRole('link', {name: 'Books'}).first().click();

    await page.getByRole('button', {name: 'Add to cart'}).first().click();

    await page.getByTitle('Close').click();
});

test("Css Identification", async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/register');

    // CSS with ID
    await page.locator('#LastName').fill('Anusha');

    // CSS with Classname
    await page.locator('.forcheckbox').first().click();

    // CSS with Attribute
    await page.locator('[name="Email"]').fill('anusha@nextiit.com');

    // CSS with ClassName & Attribute
    await page.locator('.text-box[name="FirstName"]').fill('Anusha Trainer')
})


test("Amazon Search Laptops Xpath", async({page})=>{
    await page.goto('https://www.amazon.in/');

    await page.locator('//input[@id="twotabsearchtextbox"]').fill("Laptops");
    
    await page.getByRole('link', {name:"Today's Deals"}).click();

    await expect(page.getByText("Today's Big Deals")).toBeVisible();

    await page.getByAltText('Black Friday').click();

    await page.getByTestId('product-reviews').first().click();
    
});