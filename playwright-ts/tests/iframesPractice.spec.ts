import { test, expect, FrameLocator, Frame } from '@playwright/test';

test('iframePracticeSingleFrame', async ({ page }) => {
  await page.goto("https://www.formsite.com/templates/registration-form-templates/vehicle-registration-form/ ");
  await page.locator('#imageTemplateContainer').click();

  let frame: FrameLocator = await page.frameLocator('#frame-one748593425');

  await frame.getByRole('textbox', { name: 'Proposal title' }).fill('ProposalTitleText');
  await frame.getByRole('textbox', { name: 'Location' }).fill("locationText");
  await frame.getByRole('textbox', { name: 'Proposed date' }).fill("22/12/26");
  await frame.getByRole('textbox', { name: 'Description ' }).fill("DescriptionText")

  await frame.getByRole('textbox', { name: 'First Name ' }).fill('firstNameText');
  await frame.getByRole('textbox', { name: 'Last Name ' }).fill('lastNameText');
  await frame.getByRole('textbox', { name: 'Street Address' }).fill('BangloreStreet1');

  await frame.getByRole('textbox', { name: 'City' }).fill('Banglore');
  await frame.locator('#RESULT_RadioButton-13').selectOption('Iowa');
  await frame.getByRole('textbox', { name: 'Zip Code' }).fill("123445");
  await frame.getByRole('textbox', { name: 'Phone Number' }).fill("9212345");
  await frame.getByRole('textbox', { name: 'Email Address' }).fill("iframeTesting@gmail.com");
  await page.pause();

})

test('ParentChildFrame NestedFrame', async ({ page }) => {

  await page.goto("https://www.dezlearn.com/nested-iframes-example");
  let parentFrame: FrameLocator = await page.frameLocator('#parent_iframe');

  let getHeadingText = await parentFrame.getByRole('heading', { name: 'Parent iframe', level: 4 }).innerText();
  console.log(getHeadingText);
  parentFrame.getByRole('button', { name: 'Click Here' }).click();

  let getHText = await parentFrame.locator('#processing').innerText();
  console.log(getHText);


  let childFrame = await parentFrame.frameLocator("#iframe1");
  childFrame.getByRole('button', { name: 'Click Here' }).click();

  let getFrame2Text = await childFrame.locator('#processing').innerText();
  console.log(getFrame2Text);

  await page.pause();

})

test("getAllFramesAndPrintFrameURLandName", async ({ page }) => {

  await page.goto("https://www.londonfreelance.org/courses/frames/index.html ");

  let allFrames: Frame[] = page.frames();
  let frameCount = allFrames.length;
  console.log(frameCount)

  for (let allfr of allFrames) {
    let frameName = allfr.name()
    let frameUrl = allfr.url()
    console.log(frameName)
    console.log(frameUrl)
  }

 let L2k= await page.frameLocator('[name="navbar"]').getByRole('heading',{level:3}).innerText();
console.log("Text is >>  " + L2k);
})