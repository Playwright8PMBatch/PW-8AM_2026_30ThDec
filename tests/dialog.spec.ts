import {test, expect} from '@playwright/test';

test('JavaScript Dialogs', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
   
    // listen for dialog event and handle it
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('alert');
        expect(dialog.message()).toBe('I am a JS Alert');
        await dialog.accept();
    });
    await page.getByRole('button', { name: 'Click for JS Alert' }).click();

    await page.waitForTimeout(3000);
});

test('click for JavaScript confirmation dialog', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
   
    // listen for dialog event and handle it
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('confirm');
        expect(dialog.message()).toBe('I am a JS Confirm');
        await dialog.accept();
        // await dialog.dismiss();
    });
    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();

    await page.waitForTimeout(3000);
});

test('click for JavaScript prompt', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
   
    // listen for dialog event and handle it
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('prompt');
        expect(dialog.message()).toBe('I am a JS prompt');
        // Enter text into the prompt dialog
        await dialog.accept('Hello, Playwright!');    
    });

    await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
    
    await page.waitForTimeout(3000);
    
    await page.getByRole('button', { name: 'Click for JS Prompt' }).click();  //null value
    
    await page.waitForTimeout(3000);
});

test('Handle JS script alerts using OnDialog', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');    

    page.on('dialog', async dialog => {
        // use if condition to handle different types of dialogs
        if (dialog.type() === 'alert') {
             console.log(`Dialog message: ${dialog.message()}`);
             expect(dialog.message()).toBe('I am a JS Alert');
             await dialog.accept();

        } else if (dialog.type() === 'confirm') {
             console.log(`Dialog message: ${dialog.message()}`);
            expect(dialog.message()).toBe('I am a JS Confirm');
            await dialog.accept();

        }else if (dialog.type() === 'prompt') {
            console.log(`Dialog message: ${dialog.message()}`);
            expect(dialog.message()).toBe('I am a JS prompt');
            await dialog.accept();
        }
     await page.waitForTimeout(3000);
    });

    await page.getByRole('button', { name: 'Click for JS Alert' }).click();
    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
    await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
    await page.waitForTimeout(3000);
});

test('context Menu', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/context_menu');
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('alert');
        expect(dialog.message()).toBe('You selected a context menu');
        await dialog.accept();
    });

    await page.locator('#hot-spot').click({button: 'right'});
    await page.waitForTimeout(3000);
});

test('approach 1:Handle Basic Authentication', async ({browser}) => {
    const context = await browser.newContext({
        httpCredentials: {
            username: 'admin',
            password: 'admin'
        }
    });
    const page = await context.newPage();
    await page.goto('https://the-internet.herokuapp.com/basic_auth');   
    await page.waitForTimeout(3000);
}); 

test('approach 2:Handle Basic Authentication', async ({page}) => {
    await page.goto('https://admin:admin@the-internet.herokuapp.com/basic_auth');   
    await page.waitForTimeout(3000);
}); 