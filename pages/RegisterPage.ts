import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegisterPage extends BasePage {
  // Login sayfasındaki signup formu
  readonly signupNameInput = this.page.locator('input[data-qa="signup-name"]');
  readonly signupEmailInput = this.page.locator('input[data-qa="signup-email"]');
  readonly signupButton = this.page.locator('button[data-qa="signup-button"]');

  // Kayıt formu
  readonly genderMr = this.page.locator('input#id_gender1');
  readonly passwordInput = this.page.locator('input[data-qa="password"]');
  readonly firstNameInput = this.page.locator('input[data-qa="first_name"]');
  readonly lastNameInput = this.page.locator('input[data-qa="last_name"]');
  readonly addressInput = this.page.locator('input[data-qa="address"]');
  readonly countrySelect = this.page.locator('select[data-qa="country"]');
  readonly stateInput = this.page.locator('input[data-qa="state"]');
  readonly cityInput = this.page.locator('input[data-qa="city"]');
  readonly zipcodeInput = this.page.locator('input[data-qa="zipcode"]');
  readonly mobileInput = this.page.locator('input[data-qa="mobile_number"]');
  readonly createAccountButton = this.page.locator('button[data-qa="create-account"]');

  // Sonuç
  readonly accountCreatedText = this.page.locator('h2[data-qa="account-created"]');
  readonly continueButton = this.page.locator('a[data-qa="continue-button"]');
  readonly accountDeletedText = this.page.locator('h2[data-qa="account-deleted"]');
  readonly deleteAccountButton = this.page.locator('a:has-text("Delete Account")');

  constructor(page: Page) {
    super(page);
  }

  async fillSignupForm(name: string, email: string) {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
  }

  async fillRegistrationForm(data: {
    password: string;
    firstName: string;
    lastName: string;
    address: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobile: string;
  }) {
    await this.genderMr.check();
    await this.passwordInput.fill(data.password);
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.addressInput.fill(data.address);
    await this.countrySelect.selectOption(data.country);
    await this.stateInput.fill(data.state);
    await this.cityInput.fill(data.city);
    await this.zipcodeInput.fill(data.zipcode);
    await this.mobileInput.fill(data.mobile);
    await this.createAccountButton.click();
  }

  async deleteAccount() {
    await this.deleteAccountButton.click();
  }
}