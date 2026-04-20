import { Page, Locator } from '@playwright/test';

export class BookDetailPage {
  readonly page: Page;
  readonly title: Locator;
  readonly price: Locator;
  readonly availability: Locator;
  readonly addToCartButton: Locator;
  readonly breadcrumb: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.product_main h1');
    this.price = page.locator('.product_main .price_color');
    this.availability = page.locator('.product_main .availability');
    this.addToCartButton = page.locator('button[type="submit"]');
    this.breadcrumb = page.locator('ul.breadcrumb');
  }

  async getTitle(): Promise<string> { return this.title.innerText(); }
  async getPrice(): Promise<string> { return this.price.innerText(); }
  async isInStock(): Promise<boolean> {
    const text = await this.availability.innerText();
    return text.toLowerCase().includes('in stock');
  }
  async addToCart() { await this.addToCartButton.click(); }
}
