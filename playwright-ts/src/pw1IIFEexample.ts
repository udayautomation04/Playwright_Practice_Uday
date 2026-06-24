
// IIFE funtion: playwright config file is not applicabler
// Note Playwright will use all chromium based browser chrome, edge, brave, opera
// Firefox, Safari is not based on chromium so playwirght use custom browsers engine, nightly engine for firefox, Webkit engine for safari

import { Browser, chromium, Page } from "@playwright/test";
import { log } from "node:console";

(async () => {
    let browser: Browser = await chromium.launch({ channel: 'chromium', headless: false });
    // Edge // let browser:Browser = await chromium.launch({channel: 'msedge', headless: false});
    let page: Page = await browser.newPage();
    await page.goto("https://www.google.com")
    let title: string = await page.title();
    console.log('Title is ' + title)
})();

