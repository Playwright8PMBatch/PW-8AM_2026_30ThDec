// 1. Keyboard.Press():

import {test, expect} from '@playwright/test';

test('Keyboard.Press() should work', async ({page}) => {  
    await page.goto('https://www.amazon.in/');  
    await page.waitForTimeout(5000); // Wait for 5 second
    // visible page screenshot
    await page.screenshot({path:'files/KeyboardPress.png'})

    // fullpage screenshot
    await page.screenshot({path:'files/KeyboardPressFullPage.png', fullPage:true})

    // Specific element screenshot
    await page.getByAltText('Shoes123 & sandals').screenshot({path:'files/KeyboardPressElement.png'})

    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('ArrowLeft'); 
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Delete');

    await page.keyboard.insertText('Hello World'); //Direct text enter
    await page.keyboard.type('Hello World'); //Simulate typing

    await page.keyboard.press('Control+A'); //Select all text
    await page.keyboard.press('Control+C'); //Copy selected text
    await page.keyboard.press('Control+V'); //Paste copied text

    // Hold the keys
    await page.keyboard.down('Shift');
    await page.keyboard.press('KeyA');
    await page.keyboard.up('Shift');
});

test('Keybaord Scrolling',async({page})=>{
    await page.goto('https://www.amazon.com');

    await page.keyboard.press('PageDown');  
    await page.waitForTimeout(1000); // Wait for 1 second
    await page.keyboard.press('PageUp');    
    await page.waitForTimeout(1000); // Wait for 1 second  
    await page.keyboard.press('End');
});