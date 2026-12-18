import { test, expect } from '@playwright/test';

test.describe('Top Deals', () => {
  test('Sort offers and navigate table pages', async ({ page }) => {
    // 1. Start from a fresh browser state and navigate to the Top Deals route.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');

    const table = page.getByRole('table');
    await expect(table).toBeVisible();
    await expect(page.getByRole('columnheader', { name: /Veg\/fruit name/ })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: /Price/ })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: /Discount price/ })).toBeVisible();
    await expect(page.getByRole('combobox', { name: 'Page size:' })).toBeVisible();
    await expect(page.getByRole('searchbox', { name: 'Search:' })).toBeVisible();

    // 2. Select the Veg/fruit name column header once, then select it again.
    const nameHeader = page.getByRole('columnheader', { name: /Veg\/fruit name/ });
    await nameHeader.click();
    await expect(page.getByText('Sorted by name: ascending order')).toBeVisible();

    await nameHeader.click();
    await expect(page.getByText('Sorted by name: descending order')).toBeVisible();

    // 3. Navigate to page 2 and then use First to return to page 1.
    await page.getByRole('button', { name: '2' }).click();
    await expect(page.getByRole('button', { name: '2 (current)' })).toBeVisible();

    await page.getByRole('button', { name: 'First' }).click();
    await expect(page.getByRole('button', { name: '1 (current)' })).toBeVisible();

    // 4. Change Page size from 5 to 10.
    await page.getByRole('combobox', { name: 'Page size:' }).selectOption('10');
    await expect(page.getByRole('combobox', { name: 'Page size:' })).toHaveValue('10');
    await expect(table.getByRole('row')).toHaveCount(11);
  });
});
