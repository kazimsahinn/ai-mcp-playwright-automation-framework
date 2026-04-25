import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartItems = this.page.locator('tr.cart_item');
  readonly continueShoppingButton = this.page.locator('button:has-text("Continue Shopping")');
  readonly viewCartLink = this.page.locator('a:has-text("View Cart")');
  readonly checkoutButton = this.page.locator('a:has-text("Proceed To Checkout")');
  readonly productNames = this.page.locator('td.cart_description h4 a');

  constructor(page: Page) {
    super(page);
  }

  async goto() {
    await this.navigate('/view_cart');
  }

  async getCartItemCount() {
    return this.cartItems.count();
  }

  async getProductNames() {
    return this.productNames.allTextContents();
  }

  async clickViewCart() {
    await this.viewCartLink.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }
}