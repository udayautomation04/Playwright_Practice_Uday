import { test, expect, } from '@playwright/test';

test('shadowDom elements', async ({ page }) => {

    await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");

    await page.getByRole('button', { name: 'Click Me' }).click();

    //idPassword
    await page.getByRole('textbox', { name: 'Username' }).fill('QAUserName');
    await page.getByRole('textbox', { name: 'Email' }).fill('qa2@gmail.com');
    await page.getByRole('textbox', { name: 'Bio' }).fill("Bio Text")
    await page.getByRole('button', { name: 'Submit' }).click();

    //getTextAndEnter text

    let textd = await page.getByText(`I'm nested inside another Shadow DOM!`, { exact: true }).innerText;
    console.log(textd);
    await page.getByRole('textbox', { name: 'Type inside nested shadow...' }).fill("EnterTextInShadowDom");

    //DeepClick and Get Text
    await page.getByRole('button', { name: 'Deep Click' }).click();
    let deepTextValue = await page.getByText(`Reached the deepest`).innerText();
    console.log(deepTextValue);
    

   // getTextDeepS
   let getSlotText= await page.getByText(`I am slotted content!`).innerText();
   console.log(getSlotText);

   //Shadowdom is closed

   // click on all CheckBoxes under shadowDom

  // await page.getByRole('checkbox').click();

   //Select dropDown ComboBox

await page.getByRole('combobox').selectOption('Playwright')


await page.pause();

})