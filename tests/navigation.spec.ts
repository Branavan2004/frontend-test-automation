import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Category Navigation', () => {

  test('should display 50+ category links', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    const count = await page.locator('.side_categories ul li a').count();
    expect(count).toBeGreaterThanOrEqual(50);
  });

  test('should filter to Travel category', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.clickCategory('Travel');
    await expect(page.locator('ul.breadcrumb')).toContainText('Travel');
    expect(await home.getBookCount()).toBeGreaterThan(0);
  });

  test('should navigate back to homepage via breadcrumb', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.clickCategory('Mystery');
    await page.locator('ul.breadcrumb a').first().click();
    await expect(page).toHaveURL(/index\.html|\/$/);
  });

  test('should render correctly on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    const home = new HomePage(page);
    expect(await home.getBookCount()).toBe(20);
    await expect(home.bookCards.first()).toBeVisible();
  });

});
