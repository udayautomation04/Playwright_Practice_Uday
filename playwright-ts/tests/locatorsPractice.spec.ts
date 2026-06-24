import { test, expect, FrameLocator, } from '@playwright/test';

test('LocatorPage',async({page})=>{


await page.goto('https://www.magupdate.co.uk/magazine-subscription/phrr');

//TextBoxes

await   page.getByRole('radio',{name:'I do not wish to receive FREE copies of HR Magazine regularly.'}).click();
await page.getByRole('textbox',{name:'Title', exact:true}).fill('qaTitle');
await page.getByRole('textbox',{name:'Initials'}).fill('QA Initials');
await page.getByRole('textbox',{name:'Forename'}).fill("QA forename");
await page.getByRole('textbox',{name:'Surname'}).fill("QA Surname");
await page.getByRole('textbox',{name:'Internal Routing Code'}).fill("QA Internal Routing Code");
await page.getByRole('textbox',{name:'Direct Email'}).fill("QADirectEmail@gmail.com");
await page.getByRole('textbox',{name:'Direct Telephone'}).fill("99999999");
await page.getByRole('textbox',{name:'Job Title'}).fill("QA Automation");



//SelectDropdowns

await page.locator('#Question-100034').selectOption({label:'Digital'});
await page.locator('#Question-758').selectOption({label:'Managing Director'});


//CheckBox:
await page.getByRole('checkbox',{name:'CSR'}).click();
await page.getByRole('checkbox',{name:'Employee Benefits'}).click();
await page.getByRole('checkbox',{name:'Employee Engagement'}).click();
await page.getByRole('checkbox',{name:'HR  Technology'}).click();
await page.getByRole('checkbox',{name:'Legal Services'}).click();
await page.getByRole('checkbox',{name:'Relocation'}).click();
await page.getByRole('checkbox',{name:'Talent'}).click();



// getInnerText
let telephone  =await page.getByRole('textbox',{name:'Direct Telephone'}).inputValue();
console.log(telephone);

await   page.pause();



})
test('formula',()=>{

})