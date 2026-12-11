
import { test } from '@playwright/test';

import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

test('Complete purchase with two random products', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await test.step('Login and validate inventory page', async () => {

        await loginPage.login('standard_user', 'secret_sauce');
    });

    const selectedNames = await test.step(
        'Select and add two distinct random products', async () => {

        return await inventoryPage.addRandomProducts();
    });

    await test.step('Verify shopping cart products and quantities', async () => {

        await inventoryPage.openCart();

        await cartPage.validateProducts(selectedNames);
    });

    await test.step('Complete checkout information', async () => {

        await cartPage.checkout();

        await checkoutPage.fillInformation(
            'test',
            'test last name',
            '123453'
        );
    });

    await test.step('Finish purchase and verify confirmation', async () => {

        await checkoutPage.finishPurchase();

        await checkoutPage.validateConfirmation();
    });

});
