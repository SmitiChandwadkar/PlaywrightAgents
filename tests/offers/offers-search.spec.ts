import { test, expect } from '@playwright/test';

test.describe('Top Deals', () => {
  test('Filter offers by text and handle no matches', async ({ page }) => {
    // 1. Start from a fresh browser state and navigate to the Top Deals route.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');

    const search = page.getByRole('searchbox', { name: 'Search:' });
    const table = page.getByRole('table');
    await expect(table).toBeVisible();
    await expect(search).toBeVisible();

    // 2. Enter Apple in the Search field.
    await search.fill('Apple');
    await expect(table.getByRole('row')).toHaveCount(3);
    await expect(table.getByText('Apple', { exact: true })).toBeVisible();
    await expect(table.getByText('Pineapple', { exact: true })).toBeVisible();

    // 3. Replace the query with xyz-not-a-product.
    await search.fill('xyz-not-a-product');
    await expect(table.getByRole('row', { name: 'No data' })).toBeVisible();
    await expect(table.getByText('Apple', { exact: true })).not.toBeVisible();
    await expect(table.getByText('Pineapple', { exact: true })).not.toBeVisible();

    // 4. Clear the Search field.
    await search.fill('');
    await expect(table.getByRole('row')).toHaveCount(6);
  });
});
