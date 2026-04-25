import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { RegisterPage } from '../../pages/RegisterPage';
import { testData } from '../../utils/testData';

test.describe('Register Tests', () => {
  test('TC10 - Yeni kullanıcı başarıyla kayıt olabilmeli', async ({ page }) => {
    const home = new HomePage(page);
    const register = new RegisterPage(page);

    // Login sayfasına git
    await home.goto();
    await home.goToLogin();

    // Signup formunu doldur
    await register.fillSignupForm(testData.newUser.name, testData.newUser.email);

    // Kayıt formunu doldur faker data ile
    await register.fillRegistrationForm({
      password: testData.newUser.password,
      firstName: testData.newUser.firstName,
      lastName: testData.newUser.lastName,
      address: testData.newUser.address,
      country: testData.newUser.country,
      state: testData.newUser.state,
      city: testData.newUser.city,
      zipcode: testData.newUser.zipcode,
      mobile: testData.newUser.mobile,
    });

    // "Account Created!" yazısı görünmeli
    await expect(register.accountCreatedText).toBeVisible();
    await expect(register.accountCreatedText).toHaveText('Account Created!');

    // Devam et
    await register.continueButton.click();

    // Hesabı sil (test temizliği)
    await register.deleteAccount();
    await expect(register.accountDeletedText).toBeVisible();
  });

  test('TC11 - Kayıt sayfası başlığı doğru olmalı', async ({ page }) => {
    const home = new HomePage(page);
    const register = new RegisterPage(page);

    await home.goto();
    await home.goToLogin();

    await register.fillSignupForm('Test User', 'alreadyexists@test.com');

    await expect(page).toHaveURL(/.*signup/);
  });
});