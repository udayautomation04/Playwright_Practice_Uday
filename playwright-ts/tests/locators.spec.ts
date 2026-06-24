import { test, expect } from '@playwright/test';

test('launch',async({page})=>{
// anonymous function

await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
await page.getByRole('textbox', {name:'E-Mail Address'}).fill('Uday');
await page.getByRole('textbox', {name:'Password'}).fill('pass');
await    page.pause();

})

test('launch2',async({page})=>{

await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
await page.getByRole('radio',{name:'Yes'}).click();

await    page.pause();

})



test('launch3',async({page})=>{
    

await page.goto('https://testing.qaautomationlabs.com/checkbox.php');
await page.getByRole('checkbox',{name:' Enable Checkbox 1'}).click();
await    page.pause();

})

test('launch4',async({page})=>{

await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=42&search=mac');
await page.getByRole('textbox',{name:'* Date', exact : true }).fill('2026')
await    page.pause();

})