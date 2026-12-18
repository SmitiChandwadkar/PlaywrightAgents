import { test, expect } from '@playwright/test';

test.describe('Catalog and cart', () => {
  test('Remove cart items and handle the empty cart', async ({ page }) => {
    // 1. Start from a fresh storefront, add one Brocolli to the cart, and open the cart dropdown.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await page.getByRole('button', { name: 'ADD TO CART' }).first().click();
    const cartLink = page.getByRole('link', { name: 'Cart' });
    await cartLink.click();

    let cartItems = page.getByRole('listitem');
    const broccoli = cartItems.filter({ hasText: 'Brocolli - 1 Kg' });
    await expect(broccoli).toBeVisible();
    const removeBroccoli = broccoli.getByRole('link', { name: '×' });
    await expect(removeBroccoli).toBeVisible();

    // 2. Remove Brocolli using its row remove control.
    await removeBroccoli.click();
    await expect(broccoli).toHaveCount(0);

    // 3. Open the empty cart dropdown.
    await cartLink.click();
    await cartLink.click();
    await expect(page.getByRole('heading', { name: 'You cart is empty!' })).toBeVisible();
    cartItems = page.getByRole('listitem');
    await expect(cartItems).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'PROCEED TO CHECKOUT' })).toHaveClass('disabled');
  });
});
