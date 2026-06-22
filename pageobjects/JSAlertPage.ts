import { expect, Locator, Page } from "@playwright/test";

export class JSAlertPage {

    page: Page;
    
    constructor(page: Page) {
        this.page = page;
    }

    async handleJSAlert() {
        this.page.once('dialog', async dialog => {
            expect(dialog.message()).toBe('I am a JS Alert');
            await dialog.accept();
        });
        await this.page.getByRole('button', {name: 'Click for JS Alert'}).click();
        await expect(this.page.locator('#result')).toHaveText('You successfully clicked an alert');
    }
}