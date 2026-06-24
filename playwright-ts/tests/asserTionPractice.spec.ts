import { expect, test } from '@playwright/test'


test('testAssertion', async ({ page }) => {

  await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

  //assertionExample : url contains texxt value

  expect(page.url()).toContain('account/register');

  let header = await page.getByRole('heading', { name: 'Register Account' })

  // this is to verify header is visible or not
  expect(header).toBeVisible();
  expect(header).toHaveText('Register Account')

  await page.goto('https://naveenautomationlabs.com/opencart/ui/data-testid-page.html')



})
test('elementFor Stale element', async ({ page }) => {

  await page.goto('https://naveenautomationlabs.com/opencart/ui/elementstate.html');


  await expect(page.locator('#register-btn')).toBeDisabled({ timeout: 10000 });

  await expect(page.locator('#register-btn')).toBeDisabled();

  await expect(page.locator('#firstname')).toBeEmpty();
  await expect(page.locator('#email')).toBeEmpty();
  await expect(page.locator('#firstname')).toBeEditable();

  //Negative assertions
  await expect(page.locator('#')).not.toBeEditable();




  // checkbox is checked this method specially designed for .always recommded
  await page.locator('#agree').check();

  await expect(page.locator('#agree')).toBeChecked();

  // this is to check element is clickable
  await expect(page.locator('#register-btn')).toBeEnabled();

  // uncheck and verify element is unchecked
  await page.locator('#agree').uncheck();
  await expect(page.locator('#agree')).toBeDisabled();


})



test('elementFor attributes element', async ({ page }) => {

  await page.goto('https://naveenautomationlabs.com/opencart/ui/elementstate.html');


  await expect(page.locator('#register-btn')).toBeDisabled({ timeout: 10000 });

  await expect(page.locator('#firstname')).toHaveAttribute('type', 'text')
  await expect(page.locator('#firstname')).toHaveAttribute('placeholder', 'Enter first name')

  // need to check for disable element, checkBox
  
})