import { test } from "@playwright/test";


test('rightScrool', async ({ page }) => {

    await page.goto("https://www.noon.com/uae-en/");

    let isProductPresent: boolean = await page.getByRole('heading', { name: 'FK Jewellers Dubai 5g Pure 999.9 Fine Gold Bar 24KT - 5 Grams', level: 2 }).isVisible();

    while (true) {
        if (isProductPresent) {
            await page.getByRole('heading', { name: 'FK Jewellers Dubai 5g Pure 999.9 Fine Gold Bar 24KT - 5 Grams', level: 2 }).click();
            await page.pause();
        }


        else {

            let nextButton= await page.getByRole('button', { name: 'Scroll next products' });
            
            let nextEnabled = await nextButton.isEnabled();

            
            await nextButton.click();
           

            let isNeXtButtonDis: boolean = await nextButton.first().isDisabled();

            if (isNeXtButtonDis) {
                console.log('Next Button is disabled')
                break;
            }
            await nextButton.first().click();
            
        }

    }



})