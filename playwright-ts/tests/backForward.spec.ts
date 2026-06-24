import { test, expect } from '@playwright/test';

test('backAndForward',async({page})=>{
// anonymous function

await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

 console.log(page.title());

await page.goto('https://www.google.com')
 console.log(await page.title());

await    page.goBack();
 console.log(await page.title());

await    page.goForward();
 console.log(await page.title());


 //Refresh the page
 await page.reload();
 
})