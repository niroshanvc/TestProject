import {expect, Locator, Page} from "@playwright/test";

export class CheckboxPage {
    page: Page;
    checkbox1: Locator;
    checkbox2: Locator;

    constructor(page: Page) {
        this.page = page;
        this.checkbox1 = page.getByRole('checkbox').first();
        this.checkbox2 = page.getByRole('checkbox').last();
    }

    async handleCheckbox() {
        await this.checkbox1.click();
        await expect(this.checkbox1).toBeChecked();

        if(await this.checkbox2.isChecked()) {
            console.log("Checkbox 2 is already checked");
        } else {
            await this.checkbox2.click();
        }
        await expect(this.checkbox2).toBeChecked();
        await this.checkbox2.click();
        await expect(this.checkbox2).not.toBeChecked();
    }
}
