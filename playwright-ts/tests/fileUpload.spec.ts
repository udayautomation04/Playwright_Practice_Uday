import { test, expect } from '@playwright/test'

test('uploadImageTest', async ({ page }) => {

    // upload will only work when this type attribute is present "type="file"
    // to uplaod always use "setInputFiles" method and add file path

    // Interview question: What if type=file is not present on attribute, then we need to discuss with dev team and ask him to add 

    await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html')
    await page.waitForTimeout(1000);
    await page.locator('#single-file').setInputFiles('./uploads/images/tiger.jpg');

    await page.pause();
    

});