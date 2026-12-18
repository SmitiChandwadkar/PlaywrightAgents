import { test, expect } from '@playwright/test';

test.describe('Checkout and promotions', () => {
  test('Reject an invalid promo code without changing order totals', async ({ page }) => {
    // 1. Start from a fresh storefront, add 2 Brocolli units, open the cart, and proceed to checkout.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

    const broccoliCard = page.getByRole('heading', { name: 'Brocolli - 1 Kg' }).locator('..');
    await broccoliCard.getByRole('link', { name: '+' }).click();
    await broccoliCard.getByRole('button', { name: 'ADD TO CART' }).click();
    await page.getByRole('img', { name: 'Cart' }).locator('..').click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();

    await expect(page.getByRole('row', { name: /Brocolli - 1 Kg/ })).toContainText('2');
    await expect(page.getByRole('row', { name: /Brocolli - 1 Kg/ })).toContainText('120');
    await expect(page.getByRole('row', { name: /Brocolli - 1 Kg/ })).toContainText('240');
    await expect(page.getByText('No. of Items : 1')).toBeVisible();
    await expect(page.getByText('240', { exact: true }).first()).toBeVisible();

    // 2. Enter NOT_A_VALID_CODE in the promo code field and select Apply.
    await page.getByRole('textbox', { name: 'Enter promo code' }).fill('NOT_A_VALID_CODE');
    await page.getByRole('button', { name: 'Apply' }).click();

    await expect(page.getByRole('button', { name: 'Apply' })).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText(/Invalid code/).first()).toBeVisible({ timeout: 15_000 });
    await expect(page.locator('body')).toContainText('Discount : 0%');
    await expect(page.locator('body')).toContainText('Total After Discount : 240');
  });
});
