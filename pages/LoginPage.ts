import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly emailInput = this.page.locator('input[data-qa="login-email"]');
  readonly passwordInput = this.page.locator('input[data-qa="login-password"]');
  readonly loginButton = this.page.locator('button[data-qa="login-button"]');
  readonly errorMessage = this.page.locator('p:has-text("Your email or password is incorrect!")');

  constructor(page: Page) {
    super(page);
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async isErrorVisible() {
    return this.errorMessage.isVisible();
  }
}