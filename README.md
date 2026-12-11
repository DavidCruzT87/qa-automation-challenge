# QA Automation Challenge

## Project Overview

This project contains API and UI automated tests 
using Playwright and TypeScript, as well as manual 
exploratory testing.

## Technologies

- Playwright
- TypeScript
- Node.js
- npm

## Prerequisites

- Node.js (LTS)
- npm
- Git

## Installation

Install dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install chromium
```

## API Automation

Application: Restful Booker

The automated test covers the complete booking lifecycle:
authentication, creation, retrieval, update, deletion,
and verification.

```bash
npx playwright test tests/booking-api.spec.ts --project=chromium
```

## UI Automation

Application: SauceDemo

The automated test covers an end-to-end purchase flow
using two distinct randomly selected products.

### Headless Mode

```bash
npx playwright test tests/ui.spec.ts --project=chromium
```

### Headed Mode

```bash
npx playwright test tests/ui.spec.ts --project=chromium --headed
```

### UI Mode

```bash
npx playwright test tests/ui.spec.ts --project=chromium --ui
```

## Execute All Tests

```bash
npx playwright test --project=chromium
```

## HTML Reporting

```bash
npx playwright show-report
```



## Manual Exploratory Testing

### BUG-001: Incorrect product details displayed when selecting Sauce Labs Backpack

**Application:** SauceDemo  
**URL:** https://www.saucedemo.com/  
**Test User:** problem_user  
**Environment:** macOS / Chromium  
**Bug Type:** Functional  
**Severity:** Medium  
**Priority:** High  
**Status:** Open  

### Description

Clicking on the Sauce Labs Backpack product name displays the product 
details of Sauce Labs Fleece Jacket instead.

### Preconditions

- The application is available.
- The user has valid problem_user credentials.

### Steps to Reproduce

1. Navigate to https://www.saucedemo.com/.
2. Log in using problem_user credentials.
3. Locate the Sauce Labs Backpack product.
4. Click on the Sauce Labs Backpack product name.
5. Observe the product details displayed.

### Expected Result

The application should display the product details 
corresponding to Sauce Labs Backpack.

### Actual Result

The application incorrectly displays the product details 
of Sauce Labs Fleece Jacket instead of Sauce Labs Backpack.

### Business Impact

Customers may receive incorrect product information, 
leading to confusion and potentially purchasing the 
wrong product.

### Evidence

**Screenshot 1 - Selected product**

![Selected Product](evidence/bug-001-before.png)

**Screenshot 2 - Incorrect product details**

![Incorrect Product Details](evidence/bug-001-after.png)
