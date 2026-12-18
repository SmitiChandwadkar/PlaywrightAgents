import { test, expect } from '@playwright/test';

test.describe('Checkout and promotions', () => {
  test('Complete checkout with a selected country and accepted terms', async ({ page }) => {
    // 1. Start from a fresh storefront, add one Brocolli to the cart, open the cart, select PROCEED TO CHECKOUT, then select Place Order.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

    const broccoliCard = page.getByRole('heading', { name: 'Brocolli - 1 Kg' }).locator('..');
    await broccoliCard.getByRole('button', { name: 'ADD TO CART' }).click();
    await page.getByRole('img', { name: 'Cart' }).locator('..').click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.getByRole('button', { name: 'Place Order' }).click();

    await expect(page.getByText('Choose Country')).toBeVisible();
    await expect(page.getByRole('combobox')).toBeVisible();
    await expect(page.getByRole('checkbox')).not.toBeChecked();
    await expect(page.getByRole('link', { name: 'Terms & Conditions' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Proceed' })).toBeVisible();

    // 2. Select India and attempt to proceed without accepting Terms & Conditions.
    await page.getByRole('combobox').selectOption('India');
    await page.getByRole('button', { name: 'Proceed' }).click();

    await expect(page).toHaveURL(/#\/country$/);
    await expect(page.getByText('Please accept Terms & Conditions - Required')).toBeVisible();

    // 3. Accept Terms & Conditions and select Proceed.
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Proceed' }).click();

    await expect(page.getByText(/Thank you, your order has been placed successfully/)).toBeVisible();
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
  });
});
