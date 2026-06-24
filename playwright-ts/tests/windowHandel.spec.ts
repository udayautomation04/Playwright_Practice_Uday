import { test, Page, chromium, Browser, Locator } from '@playwright/test';
import { findPackageJSON } from 'node:module';
// if any link contain target_blank then that link will open in new target_blank
// if target_blank is not mention then link will open in same tab.


// To handle multiple window our first step is to destruchered browser
// Why? >>: Whenever we are clicking on link new page is getting open,
// whenever new page or new tab is getting open a new "Page event is getting open", 
// example: If multiple tab and window get open then multiple page event get triggered ,to handle multiple event we have to use Promise.all , 
// why:> "Promise.all ([])"  this will give array of all the Promises that you are going to execute, and when all the promise are executed we will return all the promises and if any promise is getting reject then will return rejected promises.

//

test('multipleWindowHandleTest', async ({ browser }) => {

    let context = await browser.newContext();
    // context is collection of multiple pages, context will help us to handle multiple pages
    // without contxt we cannot handle multiple windows.
    //Note: Pages will not help us to handle multiple pages, page is parent if we have mutiple child window.


    let page = await context.newPage();
    // page is parentpage

    await page.goto("https://orangehrm.com/");


    //Promise example
    let [childWindowPage] = await Promise.all([
        context.waitForEvent('page'),// start listening the page event in the browser
        page.getByRole('link', { name: 'About Us' }).click()// this will click on the link
        // Do not use Await inside Promise because after click page is getting open if page is not getting open then it will wait for 30 seconds and script is get stop,

        // inside promise wait for event always written in the begin first it will click on link button and wait for new tab to get load 
    ])



    await childWindowPage.waitForLoadState();
    // page is completely loaded

    let allPages = context.pages();
    // returnns all open pages in context

    console.log("total number of pages ", allPages.length);

    childWindowPage.bringToFront();
    // this childwindow is in focus second page is activated
    console.log(childWindowPage.title());

    //
    await childWindowPage.close();
    // this will close the 

    await page.bringToFront();
    // this will back to parent window
    console.log('parent page title is ', page.title());
    await page.pause();

})

test("OpenMutipleChildWindowAndGetText", async ({ browser }) => {

    let context = await browser.newContext();
    let page = await context.newPage();

    page.goto("https://orangehrm.com/");

    let links: Locator[] = [
        page.getByRole('link', { name: 'About Us' }),
        page.getByRole('link', { name: 'Contact Us' }),
        page.getByRole('link', { name: 'Become a Partner' })
    ];


    let childWindowsPages: Page[] = [];

    for (let link of links) {
        let [childwindow] = await Promise.all([
            context.waitForEvent('page'),
            link.click()
        ]);
        await childwindow.waitForLoadState();
        childWindowsPages.push(childwindow);

    };

    for (let i = 0; i < childWindowsPages.length; i++) {
        let child = childWindowsPages[i];
        await child.bringToFront();
        console.log(await child.title());
        await child.waitForTimeout(500);
        await child.close()


    }
    console.log('Remaining pages: ', context.pages.length);

    // back to parent window
    await page.bringToFront();
    console.log('parent page title', await page.title());
    console.log('Remaining pages: ', context.pages.length);

    await page.pause();
})