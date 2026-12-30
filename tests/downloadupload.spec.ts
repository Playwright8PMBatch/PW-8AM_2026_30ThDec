import {test, expect} from '@playwright/test';

// SetINput FIles (DOM [type = file] atrribute)
test('Upload Files', async ({page})=>{
    await page.goto('https://the-internet.herokuapp.com/upload');

    await page.locator('#file-upload').setInputFiles('testfiles/Images.txt');

    await page.locator('#file-submit').click();
    await expect(page.locator('#uploaded-files')).toContainText('Images.txt');
    await page.waitForTimeout(3000);
});

// There is no type attribute for download files, so we have to use the page.waitForEvent('download') method to download the file.
test('Download Files', async ({page})=>{
    await page.goto('https://the-internet.herokuapp.com/download');

    const downloadPromise = page.waitForEvent('download'); //capture the download evenet

    await page.getByText('Images.txt').click();

    const download = await downloadPromise; //wait for the download to complete

    await download.saveAs('downloads/Images.txt');
});

test('Download Files Promise', async ({page})=>{
    await page.goto('https://the-internet.herokuapp.com/download');

    const [download] = await Promise.all([
        page.waitForEvent('download'),//capture the download evenet
        page.getByText('chooser-test.txt').click()
    ]); 

    await download.saveAs('testfiles/Images100.txt');
});

// download with the a dynamic file names
test('Download Files Promiseall dynamic file names', async ({page})=>{
    await page.goto('https://the-internet.herokuapp.com/download');

    const [download] = await Promise.all([
        page.waitForEvent('download'),//capture the download event
        page.getByText('chooser-test.txt').click(),
        page.getByText('sample.csv').click()
    ]); 

    const filename = download.suggestedFilename();;
    console.log(filename);

    await download.saveAs(`testfiles/${filename}`);
});

test.only('Download Files page.On', async ({page})=>{
    await page.goto('https://the-internet.herokuapp.com/download');

    page.on('download', async (download) => {
        const filename = download.suggestedFilename();
        console.log(filename);
        await download.saveAs(`testfiles/${filename}`)
    });

    await page.getByText('chooser-test.txt').click();

    expect(await page.getByText('chooser-test.txt').isVisible()).toBeTruthy();

    await page.getByText('sample.csv').click()
    expect(await page.getByText('sample.csv').isVisible()).toBeTruthy();
    await page.waitForTimeout(3000);  
});
