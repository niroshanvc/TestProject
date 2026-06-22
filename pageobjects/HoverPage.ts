import { expect, Locator, Page } from "@playwright/test";

export class HoverPage {
    page: Page;
    hoverLink: Locator;
    
    constructor(page: Page) {
        this.page = page;
        this.hoverLink = page.getByRole('img', { name: 'User Avatar' }).first();
    }

    async handleHover() {
        await this.hoverLink.hover();
        await this.page.getByRole('link', { name: 'View profile' }).first().click();
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.page).toHaveURL(/.*\/users\/1/);
    }
}