import { test, expect } from '@playwright/test';

test.describe('Shopping Cart Management', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
  });

  test('Add Multiple Items to Cart', async ({ page }) => {
    // 2. Click "Add to cart" on "Sauce Labs Backpack"
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // 3. Click "Add to cart" on "Sauce Labs Bike Light"
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // 4. Click "Add to cart" on "Sauce Labs Bolt T-Shirt"
    await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();

    // Verify cart badge shows "3"
    await expect(page.getByText('3')).toBeVisible();

    // Verify "Remove" button is visible for added products (should have 3)
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(3);

    // Verify "Add to cart" button is still visible for other products
    await expect(page.getByRole('button', { name: 'Add to cart' }).first()).toBeVisible();

    // Navigate to cart to verify all three items are in the cart
    await page.locator('[data-test="shopping-cart-link"]').click();

    // Verify all three items are in the cart
    await expect(page.locator('[data-test="inventory-item-name"]', { hasText: 'Sauce Labs Backpack' })).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-name"]', { hasText: 'Sauce Labs Bike Light' })).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-name"]', { hasText: 'Sauce Labs Bolt T-Shirt' })).toBeVisible();

  });
});
