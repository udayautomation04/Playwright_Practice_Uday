import { test } from '@playwright/test'

test('testWebTablePagination', async ({ page }) => {

    page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');


    let isuserPresent = await page.getByRole('cell', { name: 'john_doe' }).first();
    // If element is bisible then click on checkBox
    if (isuserPresent) {
        await page.locator('#dataTable tr').filter({ hasText: 'john_doe' }).first().getByRole('checkbox').check();
        await page.pause();
    }

})



test('selectSingleUserInWebTablePagination', async ({ page }) => {

    page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');

    while (true) {
        let isuserPresent = await page.getByRole('cell', { name: 'uday' }).first().isVisible();
        if (isuserPresent) {
            await page.locator('#dataTable tr').filter({ hasText: 'uday' }).first().getByRole('checkbox').check();
            await page.pause();
            break;
        }
        else {
            let nextElementIcon = await page.getByRole('button', { name: '›' });
            //if element is not visible click on next button
            await nextElementIcon.click();
            // what if element is disabled.
            let isNextButtonDisabled: boolean = await nextElementIcon.isDisabled();
            if (isNextButtonDisabled) {
                console.log('user not found on the page');
                break;
            }
        }
    }
    await page.pause();
})


test('selectSameUserMultipleTime', async ({ page }) => {

    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');

    while (true) {

        let isAllUserPresent = await page.locator('table#dataTable tr').filter({ hasText: 'john_doe' }).locator('input[type="checkbox"]').all();

        if (isAllUserPresent.length > 0) {
            for (let allUsers of isAllUserPresent) {
                await allUsers.check();
            }
        }
        
            let nextButton = page.getByRole('button', { name: '›' });
            let isNextButtonDisabled = await nextButton.isDisabled();
            if (isNextButtonDisabled) {
                console.log('Pagination is completed')
                break;
            }
            await page.waitForTimeout(500);
            await nextButton.click();
        
    }
    await page.pause();
});