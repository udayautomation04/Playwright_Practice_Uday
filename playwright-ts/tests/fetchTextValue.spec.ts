import { test, expect, Location, Locator } from '@playwright/test';

// Whatever text we have added 

test('fetchTextValue ',async({page})=>{
// anonymous function

await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

await page.getByRole('textbox',{name:'First Name'}).fill('Uday');
let firstName= await page.getByRole('textbox',{name:'First Name'}).inputValue();
console.log(firstName);


let firstNamePlaceHolder= await page.getByRole('textbox',{name:'First Name'}).getAttribute('placeholder')
console.log(firstNamePlaceHolder);
})


test('totalLinkOnThePageWithText ',async({page})=>{
// anonymous function

await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

// links asscociate with 'a' tag
// image associated with 'img'tag

let getAllLinks: Locator[]= await page.locator('a').all();

let linkLength= getAllLinks.length;

for(let e of getAllLinks){
  let linkText=  await e.innerText(); // this will get inner text for tags
 let hrefValue= await e.getAttribute('href');// This will get href attribute value
 console.log(linkText+ " : "+ hrefValue);


}


})