import { expect, Locator, Page } from "@playwright/test";

export class InputsPage {
    
    page: Page;
    
    constructor(page: Page) {
        this.page = page;
    }

    async handleInputs(text: string) {
        await this.page.locator('input[type="number"]').fill(text);
        await expect(this.page.locator('input[type="number"]')).toHaveValue(text);
    }  
}       