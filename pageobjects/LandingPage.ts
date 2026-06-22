import { expect, Locator, Page } from "@playwright/test";

export class LandingPage {

    page: Page;
    dropdownLink: Locator;    

    constructor(page: Page) {
        this.page = page;
        this.dropdownLink = page.getByRole('link', {name: "Dropdown"});
    }

    async gotoLandingPage() {
        await this.page.goto("https://the-internet.herokuapp.com/");
        await this.page.waitForLoadState('domcontentloaded');
    }

    async clickOnLocatorLink(linkText: string) {
        await this.page.getByRole('link', {name: linkText}).click();
        await this.page.waitForLoadState('domcontentloaded');
    }
}