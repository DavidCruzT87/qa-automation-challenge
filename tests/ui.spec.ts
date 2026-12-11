
import { expect, test } from '@playwright/test';

test('Complete purchase with two random products', async ({ page }) => {

    const selectedNames: string[] = [];

    // Step 1: Login
    await test.step('Login and validate inventory page', async () => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();

        await expect(page).toHaveURL(/inventory.html/);

        await expect(page.locator('[data-test="inventory-list"]'))
            .toBeVisible();
    });

    // Step 2: Select and add products
    await test.step('Select and add two distinct random products', async () => {

        const inventoryItems = page.locator('[data-test="inventory-item"]');

        await expect(inventoryItems.nth(1)).toBeVisible();

        const products = await inventoryItems.all();

        expect(products.length).toBeGreaterThanOrEqual(2);

        console.log(`Available products: ${products.length}`);

        const firstIndex = Math.floor(Math.random() * products.length);

        let secondIndex = Math.floor(Math.random() * products.length);

        while (secondIndex === firstIndex) {
            secondIndex = Math.floor(Math.random() * products.length);
        }

        const selectedProducts = [
            products[firstIndex],
            products[secondIndex]
        ];

        for (const product of selectedProducts) {

            const productName = await product
                .locator('[data-test="inventory-item-name"]')
                .innerText();

            selectedNames.push(productName);

            await product.getByRole('button', { name: 'Add to cart' }).click();

            console.log(`Product added: ${productName}`);
        }

        await expect(page.locator('[data-test="shopping-cart-badge"]'))
            .toHaveText('2');
    });

    // Step 3: Validate shopping cart
    await test.step('Verify shopping cart products and quantities', async () => {

        await page.locator('[data-test="shopping-cart-link"]').click();

        await expect(page).toHaveURL(/cart.html/);

        const cartItems = page.locator('[data-test="inventory-item-name"]');

        await expect(cartItems).toHaveCount(2);

        const cartNames = await cartItems.allTextContents();

        expect([...cartNames].sort())
            .toEqual([...selectedNames].sort());

        const quantities = page.locator('[data-test="item-quantity"]');

        await expect(quantities).toHaveCount(2);

        await expect(quantities).toHaveText(['1', '1']);
    });

    // Step 4: Complete checkout
    await test.step('Complete checkout information', async () => {

        await page.locator('[data-test="checkout"]').click();

        await page.locator('[data-test="firstName"]').fill('test');
        await page.locator('[data-test="lastName"]').fill('test last name');
        await page.locator('[data-test="postalCode"]').fill('123453');

        await page.locator('[data-test="continue"]').click();
    });

    // Step 5: Finish purchase
    await test.step('Finish purchase and verify confirmation', async () => {

        await page.locator('[data-test="finish"]').click();

        await expect(page.locator('[data-test="complete-header"]'))
            .toBeVisible();

        await expect(page.locator('[data-test="complete-header"]'))
            .toHaveText('Thank you for your order!');
    });

});
