import { test, expect } from '@playwright/test';

test.describe('Catalog and cart', () => {
  test('Render catalog products and empty cart summary', async ({ page }) => {
    // 1. Start from a fresh browser state and navigate to the GreenKart storefront.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

    await expect(page.getByRole('searchbox', { name: 'Search for Vegetables and' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Top Deals' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Cart' })).toBeVisible();

    // 2. Inspect the initial cart summary and representative product cards, including Brocolli - 1 Kg.
    const broccoli = page.getByRole('heading', { name: 'Brocolli - 1 Kg' });
    await expect(broccoli).toBeVisible();
    await expect(broccoli.locator('..')).toContainText('120');
    await expect(page.getByRole('spinbutton').first()).toHaveValue('1');
    await expect(page.getByRole('link', { name: '–' }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: '+' }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'ADD TO CART' }).first()).toBeVisible();

    await expect(page.getByRole('row', { name: /Items\s*:\s*0/ })).toBeVisible();
    await expect(page.getByRole('row', { name: /Price\s*:\s*0/ })).toBeVisible();
  });
});
