import { test, expect } from '@playwright/test';

test.describe('Checkout and promotions', () => {
  test('Prevent checkout completion without country and terms', async ({ page }) => {
    // 1. Start from a fresh storefront, add one product, and navigate through the cart to the country step.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

    const broccoliCard = page.getByRole('heading', { name: 'Brocolli - 1 Kg' }).locator('..');
    await broccoliCard.getByRole('button', { name: 'ADD TO CART' }).click();
    await page.getByRole('img', { name: 'Cart' }).locator('..').click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.getByRole('button', { name: 'Place Order' }).click();

    await expect(page.getByRole('combobox')).toHaveValue('Select');
    await expect(page.getByRole('combobox').locator('option:checked')).toHaveText('Select');
    await expect(page.getByRole('checkbox')).not.toBeChecked();

    // 2. Select Proceed without choosing a country or accepting the terms.
    await page.getByRole('button', { name: 'Proceed' }).click();

    await expect(page).toHaveURL(/#\/country$/);
    await expect(page.getByText(/Please choose your country|Please accept Terms & Conditions/)).toBeVisible();
  });
});
