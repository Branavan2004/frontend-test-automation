import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Homepage', () => {

  test('should load with the correct title', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await expect(page).toHaveTitle(/Books to Scrape/i);
  });

  test('should display 20 books by default', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    expect(await home.getBookCount()).toBe(20);
  });

  test('should display a valid price for every book', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    const prices = page.locator('article.product_pod .price_color');
    const count = await prices.count();
    for (let i = 0; i < count; i++) {
      const text = await prices.nth(i).innerText();
      expect(text).toMatch(/^£\d+\.\d{2}$/);
    }
  });

  test('should navigate to page 2 via pagination', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.goToNextPage();
    await expect(page).toHaveURL(/page-2/);
    expect(await home.getBookCount()).toBeGreaterThan(0);
  });

  test('should filter books by category', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.clickCategory('Mystery');
    await expect(page.locator('ul.breadcrumb')).toContainText('Mystery');
    expect(await home.getBookCount()).toBeGreaterThan(0);
  });

});
