import { test, expect } from '@playwright/test';

test.describe('Catalog and cart', () => {
  test('Adjust product quantity and verify decrement boundary', async ({ page }) => {
    // 1. Start from a fresh storefront and locate the Brocolli - 1 Kg card.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    const broccoli = page.getByRole('heading', { name: 'Brocolli - 1 Kg' });
    const quantity = page.getByRole('spinbutton').first();
    await expect(broccoli).toBeVisible();
    await expect(quantity).toHaveValue('1');

    // 2. Use the increment control once, then use the decrement control once.
    await page.getByRole('link', { name: '+' }).first().click();
    await expect(quantity).toHaveValue('2');
    await page.getByRole('link', { name: '–' }).first().click();
    await expect(quantity).toHaveValue('1');

    // 3. Use the decrement control while the quantity is 1.
    await page.getByRole('link', { name: '–' }).first().click();
    await expect(quantity).toHaveValue('1');
  });
});
