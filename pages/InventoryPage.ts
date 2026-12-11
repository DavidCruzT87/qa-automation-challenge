
import { Locator, Page, expect } from '@playwright/test';

export class InventoryPage {

    readonly page: Page;
    readonly inventoryList: Locator;
    readonly inventoryItems: Locator;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;

    constructor(page: Page) {

        this.page = page;

        this.inventoryList = page.locator('[data-test="inventory-list"]');
        this.inventoryItems = page.locator('[data-test="inventory-item"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    }

    async addRandomProducts(): Promise<string[]> {

        await expect(this.inventoryList).toBeVisible();
        await expect(this.inventoryItems.nth(1)).toBeVisible();

        const products = await this.inventoryItems.all();

        expect(products.length).toBeGreaterThanOrEqual(2);

        const firstIndex = Math.floor(Math.random() * products.length);

        let secondIndex = Math.floor(Math.random() * products.length);

        while (secondIndex === firstIndex) {
            secondIndex = Math.floor(Math.random() * products.length);
        }

        const selectedProducts = [
            products[firstIndex],
            products[secondIndex]
        ];

        const selectedNames: string[] = [];

        for (const product of selectedProducts) {

            const productName = await product
                .locator('[data-test="inventory-item-name"]')
                .innerText();

            await product
                .getByRole('button', { name: 'Add to cart' })
                .click();

            selectedNames.push(productName);

            console.log(`Product added: ${productName}`);
        }

        await expect(this.cartBadge).toHaveText('2');

        return selectedNames;
    }

    async openCart() {

        await this.cartLink.click();

        await expect(this.page).toHaveURL(/cart\.html/);
    }
}
