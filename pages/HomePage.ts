import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly bookCards: Locator;
  readonly categoryLinks: Locator;
  readonly nextButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.bookCards = page.locator('article.product_pod');
    this.categoryLinks = page.locator('.side_categories ul li a');
    this.nextButton = page.locator('li.next a');
  }

  async goto() { await this.page.goto('/'); }
  async getBookCount(): Promise<number> { return this.bookCards.count(); }
  async clickCategory(name: string) {
    await this.categoryLinks.filter({ hasText: name }).click();
  }
  async goToNextPage() { await this.nextButton.click(); }
}
