import { expect, Locator, Page } from "@playwright/test";

export class DropdownPage {

    page: Page;
    dropdownField: Locator;

    constructor(page: Page) {
        this.page = page;
        this.dropdownField = page.locator('#dropdown');
    } 

    async handleDropdown(optionToBeSelect: string, expectedValue: string) {
        await this.dropdownField.selectOption(optionToBeSelect);
        await expect(this.dropdownField).toHaveValue(expectedValue);
    }

}