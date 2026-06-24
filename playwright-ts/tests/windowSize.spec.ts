import { test, expect, Locator } from '@playwright/test';


// for multiple TS: Note if view
test.use({viewport: {height :800,width: 800}})

test('window', async ({ page }) => {
    // anonymous function

    // if this line mention in test Script this will take first preference
    page.setViewportSize({width:768,height:1024})
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await page.pause();

})