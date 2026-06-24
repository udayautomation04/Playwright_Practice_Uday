import { test, expect, Locator } from '@playwright/test';

test('GetAllPageLinksAndTextWithSingleMethod', async ({ page }) => {
    // anonymous function

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

    let getallText: string[] = await page.locator('a').allInnerTexts();
    for (let e of getallText) {
        console.log(e);
    }

    //get link count example

    let linkCount = await page.locator('a').count();
    console.log("link count is " + linkCount);

})



test('GetAllPageLinksAndClickForgotPassword', async ({ page }) => {
    // anonymous function

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

    let getallText: Locator[] = await page.locator('a.list-group-item').all();
    for (let e of getallText) {
        let getText = (await e.innerText()).trim();
        if (getText === 'Forgotten Password') {
            await e.click();
            break;
        }
    }
    console.log(await page.title());
    await page.pause();


})
//locator('tr').filter({hasText:'Selenium'}).getByRole('checkbox')
