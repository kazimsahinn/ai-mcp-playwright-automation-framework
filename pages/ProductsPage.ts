import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly searchInput = this.page.locator('input#search_product');
  readonly searchButton = this.page.locator('button#submit_search');
  readonly productCards = this.page.locator('.productinfo');
  readonly addToCartButtons = this.page.locator('.add-to-cart');

  constructor(page: Page) {
    super(page);
  }

  async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  async getProductCount() {
    return this.productCards.count();
  }

  async addFirstProductToCart() {
    await this.addToCartButtons.first().click();
  }
}