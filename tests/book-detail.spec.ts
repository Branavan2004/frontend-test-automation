import { test, expect } from '@playwright/test';
import { BookDetailPage } from '../pages/BookDetailPage';

test.describe('Book Detail Page', () => {

  test('should display a valid price', async ({ page }) => {
    await page.goto('/catalogue/a-light-in-the-attic_1000/index.html');
    const detail = new BookDetailPage(page);
    expect(await detail.getPrice()).toMatch(/^£\d+\.\d{2}$/);
  });

  test('should display the book title', async ({ page }) => {
    await page.goto('/catalogue/a-light-in-the-attic_1000/index.html');
    const detail = new BookDetailPage(page);
    const title = await detail.getTitle();
    expect(title.length).toBeGreaterThan(0);
  });

  test('should show availability status', async ({ page }) => {
    await page.goto('/catalogue/a-light-in-the-attic_1000/index.html');
    const detail = new BookDetailPage(page);
    const inStock = await detail.isInStock();
    expect(typeof inStock).toBe('boolean');
  });

  test('should have breadcrumb linking back to catalogue', async ({ page }) => {
    await page.goto('/catalogue/a-light-in-the-attic_1000/index.html');
    const detail = new BookDetailPage(page);
    await detail.breadcrumb.locator('a').nth(1).click();
    await expect(page).toHaveURL(/catalogue/);
  });

  test('should show product description', async ({ page }) => {
    await page.goto('/catalogue/a-light-in-the-attic_1000/index.html');
    const description = page.locator('#product_description ~ p');
    await expect(description).toBeVisible();
    const text = await description.innerText();
    expect(text.length).toBeGreaterThan(10);
  });

});
