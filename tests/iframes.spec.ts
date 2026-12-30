import {test,expect} from '@playwright/test';

test('iframes', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/iframe');
    const iframe = page.frameLocator('#mce_0_ifr');

    await expect(iframe.locator('#tinymce')).toBeVisible();    
    await expect(iframe.locator('#tinymce')).toHaveText('Your content goes here.');
    await page.waitForTimeout(2000);
});

test('Nested Frames', async ({page}) => {
    await page.goto('https://demoqa.com/nestedframes');

    const frames = page.frames();
    console.log(frames.length);

    const parentFrame = page.frameLocator('#frame1');
    await expect(parentFrame.locator('body')).toHaveText('Parent frame');

    const childFrame = parentFrame.frameLocator('iframe');
    await expect(childFrame.locator('body')).toHaveText('Child Iframe');
});

