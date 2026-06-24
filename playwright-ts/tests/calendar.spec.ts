import { test } from '@playwright/test'


test('test', async ({ page }) => {

    await page.goto('https://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html');

    await page.locator('#datepicker').click();
    //  await page.locator('a[title="Next"]').click()

    let month = await page.locator('.ui-datepicker-month').textContent();
    let year = await page.locator('.ui-datepicker-year').textContent();
    console.log(month);
    let currentMonthYear = `${month?.trim()} ${year?.trim()}`

    let expectedMonthYear = "December 2027"
    while (true) {
        if (currentMonthYear === expectedMonthYear) {
            await page.getByRole('link', { name: '22', exact: true }).click();
            await page.pause();
            break;
        }
        else {
            await page.locator('a[title="Next"]').click();
            month = await page.locator('.ui-datepicker-month').textContent();
            year = await page.locator('.ui-datepicker-year').textContent();
            console.log(month);
            currentMonthYear = `${month?.trim()} ${year?.trim()}`
        }
    }
    await page.pause();

})

test('selectDateInFebMonth', async ({ page }) => {

    await page.goto('https://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html');

    await page.locator('#datepicker').click();
    //  await page.locator('a[title="Next"]').click()

    let month = await page.locator('.ui-datepicker-month').textContent();
    let year = await page.locator('.ui-datepicker-year').textContent();
    console.log(month);
    let currentMonthYear = `${month?.trim()} ${year?.trim()}`

    let expectedMonth = "March"
    let expectedYear = 2028;
    let date = 29;


    if (expectedMonth === 'February') {
        let isLeap = expectedYear % 4 === 0 && expectedYear % 400 !== 0 || expectedYear % 100 === 0;
        const isLeapp: number = Number(isLeap);


        if (date < 1 || date > isLeapp) {
            console.log('wrong date')
        }
    }
    // Navigate to expected month/year
    while (true) {

        const month = await page.locator('.ui-datepicker-month').textContent();
        const year = await page.locator('.ui-datepicker-year').textContent();

        const currentMonthYear = `${month?.trim()} ${year?.trim()}`;
        const expectedMonthYear = `${expectedMonth} ${expectedYear}`;

        console.log(currentMonthYear);

        if (currentMonthYear === expectedMonthYear) {

            await page.getByRole('link', {
                name: `${date}`,
                exact: true
            }).click();

            console.log(`Selected date: ${date}-${expectedMonth}-${expectedYear}`);

            break;
        }

        await page.locator('a[title="Next"]').click();
    }

    await page.pause();
})


