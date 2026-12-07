import 'dotenv/config';
import assert from 'node:assert/strict';
import { After, Before, Given, setDefaultTimeout, Then, When, World, setWorldConstructor } from '@cucumber/cucumber';
import { chromium, type Browser, type Page } from 'playwright';

class GmailWorld extends World {
    browser!: Browser;
    page!: Page;
}

setWorldConstructor(GmailWorld);
setDefaultTimeout(60_000);

Before(async function (this: GmailWorld) {
    this.browser = await chromium.launch({ headless: process.env.HEADED !== '1' });
    this.page = await this.browser.newPage();
});

After(async function (this: GmailWorld) {
    await this.browser?.close();
});

Given('the browser is on the Gmail homepage', async function (this: GmailWorld) {
    await this.page.goto('https://www.gmail.com/', { waitUntil: 'domcontentloaded' });
});

Then('the page title should contain {string}', async function (this: GmailWorld, expectedText: string) {
    const title = await this.page.title();
    assert.ok(
        title.toLowerCase().includes(expectedText.toLowerCase()),
        `Expected page title "${title}" to contain "${expectedText}"`,
    );
});

Given('the Gmail sign-in page is open', async function (this: GmailWorld) {
    await this.page.goto('https://mail.google.com/', { waitUntil: 'domcontentloaded' });
});

When('I submit the configured Gmail username', async function (this: GmailWorld) {
    const username = process.env.GMAIL_USER;
    const password = process.env.GMAIL_PASSWORD;
    if (!username || !password) {
        throw new Error('Set GMAIL_USER and GMAIL_PASSWORD in .env before running the login test.');
    }

    await this.page.locator('#identifierId').fill(username);
    await this.page.locator('#identifierNext').click();
    await this.page.locator('input[name="Passwd"]').waitFor({ state: 'visible', timeout: 15000 });
});

When('I submit the configured Gmail password', async function (this: GmailWorld) {
    const password = process.env.GMAIL_PASSWORD;
    if (!password) {
        throw new Error('Set GMAIL_PASSWORD in .env before running the login test.');
    }

    await this.page.locator('input[name="Passwd"]').fill(password);
    await this.page.locator('#passwordNext').click();
    await this.page.waitForURL(/mail\.google\.com/i, { timeout: 45000 });
});

Then('the Gmail inbox should be open', async function (this: GmailWorld) {
    assert.match(this.page.url(), /^https:\/\/mail\.google\.com\//i);
    assert.match(await this.page.title(), /gmail/i);
});