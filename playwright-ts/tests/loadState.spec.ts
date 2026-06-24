import { test, expect } from '@playwright/test';

//Scenario: 
// 1) After launch page will initialy available or not??
//Ans1) it depends on application to application page to page
test('page loading state test ',async({page})=>{
// anonymous function

await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login',{waitUntil:'load'});

 //1) load: All resources (images, elements, css, scripts, ) loaded -- deafult option either you right it or not.
 // await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login',{waitUntil:'load'});
 //await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
 

 //2) doncontentloaded: Complete HTML elements loaded in the dom , we will not use this because what if element is loaded on dom not not visible on page.
 // if 100 element available inside the dom then all 100 element visible on the page 

 //3) networkidle: all the network call completed now , no network activity for last 500miliseconds
 // it is not at all good practice. 
})