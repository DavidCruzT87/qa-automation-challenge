
import { Locator, Page, expect } from '@playwright/test';

export class CheckoutPage {

    readonly page: Page;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly postalCode: Locator;
    readonly continueButton: Locator;
    readonly finishButton: Locator;
    readonly confirmation: Locator;

    constructor(page: Page) {

        this.page = page;

        this.firstName = page.locator('[data-test="firstName"]');
        this.lastName = page.locator('[data-test="lastName"]');
        this.postalCode = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.confirmation = page.locator('[data-test="complete-header"]');
    }

    async fillInformation(
        firstName: string,
        lastName: string,
        postalCode: string
    ) {

        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.postalCode.fill(postalCode);

        await this.continueButton.click();

        await expect(this.page)
            .toHaveURL(/checkout-step-two\.html/);
    }

    async finishPurchase() {

        await this.finishButton.click();

        await expect(this.page)
            .toHaveURL(/checkout-complete\.html/);
    }

    async validateConfirmation() {

        await expect(this.confirmation).toBeVisible();

        await expect(this.confirmation)
            .toHaveText('Thank you for your order!');
    }
}
