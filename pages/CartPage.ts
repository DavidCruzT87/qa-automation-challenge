
import { Locator, Page, expect } from '@playwright/test';

export class CartPage {

    readonly page: Page;
    readonly cartItems: Locator;
    readonly quantities: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.cartItems = page.locator('[data-test="inventory-item-name"]');
        this.quantities = page.locator('[data-test="item-quantity"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }

    async validateProducts(selectedNames: string[]) {

        await expect(this.cartItems).toHaveCount(2);

        const cartNames = await this.cartItems.allTextContents();

        expect([...cartNames].sort())
            .toEqual([...selectedNames].sort());

        await expect(this.quantities).toHaveCount(2);

        await expect(this.quantities).toHaveText(['1', '1']);
    }

    async checkout() {

        await this.checkoutButton.click();

        await expect(this.page)
            .toHaveURL(/checkout-step-one\.html/);
    }
}
