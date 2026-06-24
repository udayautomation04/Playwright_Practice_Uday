import { test, expect, Locator, } from '@playwright/test';


test('svgExampleWithBoundingBox', async ({ page }) => {

    await page.goto('https://petdiseasealerts.org/forecast-map#/');

     await page.waitForTimeout(10000);
    let frame = await page.frameLocator('iframe[id*="map-instance"]');

    let allRegions: Locator[] = await frame.locator('//*[local-name()="g" and @class="region"]').all();

    console.log('length is > '+allRegions.length);

    for (let reg of allRegions) {
        
        let box = await reg.boundingBox();
        let centreX = box!.x + box!.width / 2;
        let centreY = box!.y + box!.width / 2;
        await page.mouse.move(centreX, centreY);

        let stateNames = await reg.getAttribute('id');
        console.log(stateNames);
       
    }
    await page.pause();

});