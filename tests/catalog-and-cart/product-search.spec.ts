import { test, expect } from '@playwright/test';

test.describe('Catalog and cart', () => {
  test('Filter catalog by matching and unmatched search terms', async ({ page }) => {
    // 1. Start from a fresh storefront state and enter Mango in the catalog search field.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    const searchbox = page.getByRole('searchbox', { name: 'Search for Vegetables and' });
    await searchbox.pressSequentially('Mango');

    const mango = page.getByRole('heading', { name: 'Mango - 1 Kg' });
    await expect(mango).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toHaveCount(0);
    await expect(mango.locator('..').getByRole('button', { name: 'ADD TO CART' })).toBeVisible();

    // 2. Replace the query with xyz-not-a-product.
    await searchbox.fill('');
    await searchbox.pressSequentially('xyz-not-a-product');

    await expect(page.getByRole('heading', { name: 'Sorry, no products matched' })).toBeVisible();
    await expect(page.getByText('Enter a different keyword and')).toBeVisible();

    // 3. Clear the search field.
    await searchbox.fill('');

    await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Mango - 1 Kg' })).toBeVisible();
  });
});
