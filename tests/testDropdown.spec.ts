import {expect, test} from '@playwright/test'
import { LandingPage } from '../pageobjects/LandingPage'
import { DropdownPage } from '../pageobjects/DropdownPage';
import { CheckboxPage } from '../pageobjects/CheckboxPage';
import { HoverPage } from '../pageobjects/HoverPage';
import { JSAlertPage } from '../pageobjects/JSAlertPage';
import { InputsPage } from '../pageobjects/InputsPage';
    
test('Test dropdown field', async ({page})=> {
    const landingPage = new LandingPage(page);
    await landingPage.gotoLandingPage();
    await landingPage.clickOnLocatorLink("Dropdown");

    const dropdownPage = new DropdownPage(page);
    await dropdownPage.handleDropdown("Option 1", "1");
});

test('Test checkboxes', async ({page}) => {
    const landingPage = new LandingPage(page);
    await landingPage.gotoLandingPage();
    await landingPage.clickOnLocatorLink("Checkboxes");

    const checkboxPage = new CheckboxPage(page);
    await checkboxPage.handleCheckbox();    
})

test('Test hover over an element and view its profile link', async ({page}) => {
    const landingPage = new LandingPage(page);
    await landingPage.gotoLandingPage();
    await landingPage.clickOnLocatorLink("Hovers");

    const hoverPage = new HoverPage(page);
    await hoverPage.handleHover();
})

test('Test javascript alerts', async ({page}) => {
    const landingPage = new LandingPage(page);
    await landingPage.gotoLandingPage();
    await landingPage.clickOnLocatorLink("JavaScript Alerts");

    const jsAlertPage = new JSAlertPage(page);
    await jsAlertPage.handleJSAlert();
})

test('Test inputs', async ({page}) => {
    const landingPage = new LandingPage(page);
    await landingPage.gotoLandingPage();
    await landingPage.clickOnLocatorLink("Inputs");

    const inputsPage = new InputsPage(page);
    await inputsPage.handleInputs("12345");
})  