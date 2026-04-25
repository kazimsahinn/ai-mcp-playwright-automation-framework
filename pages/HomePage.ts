import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly logo = this.page.locator('img[alt="Website for automation practice"]');
  readonly navLogin = this.page.locator('a[href="/login"]');
  readonly navProducts = this.page.locator('a[href="/products"]');
  readonly navCart = this.page.locator('a[href="/view_cart"]');
  readonly kidsCategory = this.page.locator('a[href="#Kids"]');

  constructor(page: Page) {
    super(page);
  }

  async goto() {
    await this.navigate('/');
  }

  async goToLogin() {
    await this.navLogin.click();
  }

  async goToProducts() {
    await this.navProducts.click();
  }

  async goToCart() {
    await this.navCart.click();
  }

  async clickKidsCategory() {
    await this.kidsCategory.click();
  }
}