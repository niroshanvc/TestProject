# Playwright Test Suite

This project contains end-to-end (E2E) automated tests built with **Playwright**, **TypeScript**, and the **Page Object Model (POM)** design pattern. Tests are configured to run against the pages on [The Internet Herokuapp](https://the-internet.herokuapp.com/).

---

## Getting Started

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (version 18 or higher is recommended).

### 2. Install Dependencies
Run the following command in the project root to install the required package dependencies:
```bash
npm install
```

### 3. Install Playwright Browsers
Install the browser binaries required by Playwright (Chromium, Firefox, WebKit):
```bash
npx playwright install
```

---

## Running the Tests

You can run the tests using the following Playwright CLI commands:

### Run All Tests
To run all tests in the suite:
```bash
npx playwright test
```

### Run a Specific Test File
To run tests in a specific file (e.g., `testDropdown.spec.ts`):
* **On Windows (PowerShell/CMD):**
  ```bash
  npx playwright test tests/testDropdown.spec.ts
  ```

### Run Tests in Headed Mode
To view the browser UI during test execution:
```bash
npx playwright test --headed
```

### View Test Report
After running the tests, view the detailed HTML report:
```bash
npx playwright show-report
```

---

## Project Structure
* **`tests/`**: Contains the test specification files (e.g., `testDropdown.spec.ts`).
* **`pageobjects/`**: Page Object classes encapsulating the page locators and interaction logic (e.g., `DropdownPage`, `CheckboxPage`, `HoverPage`, `JSAlertPage`, `InputsPage`).
* **`playwright.config.ts`**: The main configuration file for Playwright tests, browsers, reporters, and parallelization.
