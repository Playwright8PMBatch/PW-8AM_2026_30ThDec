import {test,expect} from '@playwright/test'

test.only("Get the count of dropdownlist items", async({page})=>{
    await page.goto('https://www.amazon.in/');

    // get the dropdown element: interactive dropdown html  ==> Select, Option
    const dropdown =  page.locator('#searchDropdownBox');  // dropdown element
    const listitem = dropdown.locator('option');  // options from the dropdown list items

    await page.getByText('Search Amazon.in').fill('Toys & Games', {force: true});
    // approach- 1
    const count = await listitem.count();
    console.log(count);

    // approach 2
    console.log(await listitem.count());
});

test("Different ways to select option from dropdown", async({page})=>{
    await page.goto('https://www.amazon.in/');

    // get the dropdown element: interactive dropdown html  ==> Select, Option
    const dropdown =  page.locator('#searchDropdownBox');  // dropdown element
    const listitem = dropdown.locator('option');  // options from the dropdown list items

    // approach- 1 name
    await dropdown.selectOption('Home & Kitchen');
    await page.locator('#searchDropdownBox').selectOption('Movies & TV Shows');

    // approach 2 Label
    await dropdown.selectOption({label:'Toys & Games'});

    // approach 3   Index
     await dropdown.selectOption({index:30});

    //  Approach 4  (value attribute)
    await dropdown.selectOption({value:'search-alias=pets'});
    
    await page.waitForTimeout(6000);
});

test("Capture the list of item", async({page})=>{
    await page.goto('https://www.amazon.in/');

    // get the dropdown element: interactive dropdown html  ==> Select, Option
    const dropdown =  page.locator('#searchDropdownBox');  // dropdown element
    const listitem = dropdown.locator('option');  // options from the dropdown list items

    console.log(await listitem.nth(15).innerText());  // which we can see in webpage
    console.log(await listitem.nth(20).textContent()); //Retrive content from DOM
});

test("Capture the list of items", async({page})=>{
    await page.goto('https://www.amazon.in/');

    // get the dropdown element: interactive dropdown html  ==> Select, Option
    const dropdown =  page.locator('#searchDropdownBox');  // dropdown element
    const listitem = dropdown.locator('option');  // options from the dropdown list items

    const count = await listitem.count();
    // capture all ite items in array format
    const innerlist = await listitem.allInnerTexts();  // which we can see in webpage
    const textlist = await listitem.allTextContents(); //Retrive content from DOM
    console.log('*****AllINnerText*****', innerlist);
    console.log('*****AllTextContents*****', textlist);

    for(let a in innerlist){
        if(innerlist[a] === 'Toys & Games'){
            console.log('Toys & Games index is ', a);
        }
    }

    // validation:
    expect(count).toBe(45);
});

