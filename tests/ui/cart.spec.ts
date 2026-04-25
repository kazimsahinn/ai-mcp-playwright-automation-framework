import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { CartPage } from '../../pages/CartPage';
import { closeAdIfPresent } from '../../utils/helpers';

test.describe('Cart Tests', () => {
  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await closeAdIfPresent(page);
    await home.goToProducts();
    await closeAdIfPresent(page);
  });

  test('TC07 - Ürün sepete eklenebilmeli', async ({ page }) => {
    const cart = new CartPage(page);

    await page.locator('.productinfo').first().hover();
    await page.locator('.productinfo .add-to-cart').first().click();
    await closeAdIfPresent(page);
    await cart.clickViewCart();

    const itemCount = await cart.getCartItemCount();
    expect(itemCount).toBeGreaterThan(0);
  });

  test('TC08 - Sepete eklenen ürün adı doğru olmalı', async ({ page }) => {
    const cart = new CartPage(page);

    const firstProductName = await page.locator('.productinfo p').first().textContent();

    await page.locator('.productinfo').first().hover();
    await page.locator('.productinfo .add-to-cart').first().click();
    await closeAdIfPresent(page);
    await cart.clickViewCart();

    const cartProductNames = await cart.getProductNames();
    expect(cartProductNames[0]).toBe(firstProductName?.trim());
  });

  test('TC09 - Birden fazla ürün sepete eklenebilmeli', async ({ page }) => {
    const cart = new CartPage(page);

    await page.locator('.productinfo').nth(0).hover();
    await page.locator('.productinfo .add-to-cart').nth(0).click();
    await closeAdIfPresent(page);
    await cart.continueShopping();

    await page.locator('.productinfo').nth(1).hover();
    await page.locator('.productinfo .add-to-cart').nth(1).click();
    await closeAdIfPresent(page);
    await cart.clickViewCart();

    const itemCount = await cart.getCartItemCount();
    expect(itemCount).toBe(2);
  });
});