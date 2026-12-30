import {test,expect} from '@playwright/test'

test('table without header capture the count', async({page})=>{
    await page.goto('https://obstaclecourse.tricentis.com/Obstacles/41032/retry');

    const table = page.locator('#rowCountTable');
    const rows = table.locator('tr');
    const cell = rows.locator('td');

    let Rowscount = await rows.count();
    console.log('the number of rows is:', Rowscount);
    // count of cell
    console.log('the cells count:', await cell.count());

    await page.locator('#rowcount').fill(String(Rowscount));
    await page.locator('#sample').click();

    await page.waitForTimeout(4000);
});


test('table with header capture the count', async({page})=>{
    await page.goto('https://obstaclecourse.tricentis.com/Obstacles/70310/retry');

    const table = page.locator('#orderTable');
    const tbody = table.locator('tbody');
    const rows = tbody.locator('tr')
    const cell = rows.locator('td');

    let Rowscount = await rows.count();
    console.log('the number of rows is:', Rowscount);
    console.log('the cells count:', await cell.count());

    // capture last row text
    console.log(await rows.last().allInnerTexts());
    const orderid = rows.last().locator('td').nth(1);
    let ordertext = await orderid.textContent();
    console.log('The last row text', ordertext);
    
    await page.locator('#ordervalue').fill(String(ordertext));
    await page.waitForTimeout(4000);
});


test('table with verification and validation', async({page})=>{
    await page.goto('https://obstaclecourse.tricentis.com/Obstacles/23292/retry');

    const todotable =   page.locator('#todo-tasks')
    const completedTable = page.locator('#completed-tasks')

    const rows = todotable.locator('tbody tr');
    let rowcount = await rows.count();

    console.log("the number rows in todotable",rowcount );
    // verification (Non-retry assertion)
    expect(rowcount).toBe(8);

    // Auto-retry assertions(Element is not loaded, wait and retry the element check)
    await expect.soft( page.locator('#todo-tasks2')).toBeVisible();

     console.log("the number rows in todotable",rowcount );
    // verification (Non-retry assertion)
    expect(rowcount).toBe(8);


    await page.waitForTimeout(4000);
});

test.only('table with header Drag/drop', async({page})=>{
    await page.goto('https://obstaclecourse.tricentis.com/Obstacles/23292/retry');

    const todotable =   page.locator('#todo-tasks')
    const completedTable = page.locator('#completed-tasks')

    const rows = todotable.locator('tbody tr');
    const rowcount = await rows.count()
    console.log("the number rows in todotable", rowcount);

// create a looping to capture the ID's
    let Ids:number[] = [] ;
    for(let i= 1; i<rowcount-1;i++){
        let Id = await todotable.locator('tbody').locator('tr').nth(i).locator('td').first().allInnerTexts()
        Ids.push(Number(Id));
    }
    console.log(Ids);

    // sort the Array values
    Ids.sort((a,b)=> a-b);
    console.log(Ids);  //[ 1, 2, 3, 4, 5, 6 ]

    // Find the Row Based on 
    for(let i of Ids){
    // Find the Row
    let sourceRow = todotable.locator('tbody tr').filter({has: page.locator('td:first-child').getByText(String(i),{exact:true})});
    console.log(await sourceRow.innerText());

    // Drag & Drop the Item
    await sourceRow.dragTo(completedTable);

    console.log(`The Task ${i} moved successfully`);

    }
    
    await page.waitForTimeout(4000);
});