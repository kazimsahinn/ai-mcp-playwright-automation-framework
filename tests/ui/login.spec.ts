import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { LoginPage } from '../../pages/LoginPage';
import { testData } from '../../utils/testData';

test.describe('Login Tests', () => {
  test('TC01 - Geçersiz credentials ile hata mesajı görünmeli', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);

    await home.goto();
    await home.goToLogin();
    await login.login(testData.invalidUser.email, testData.invalidUser.password);

    expect(await login.isErrorVisible()).toBeTruthy();
  });

  test('TC02 - Login sayfası URL ve title doğru olmalı', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.goToLogin();

    await expect(page).toHaveURL(/.*login/);
    await expect(page).toHaveTitle('Automation Exercise - Signup / Login');
  });
});