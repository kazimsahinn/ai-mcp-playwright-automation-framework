import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { ProductsPage } from '../../pages/ProductsPage';
import { testData } from '../../utils/testData';
import { closeAdIfPresent } from '../../utils/helpers';

test.describe('Products Tests', () => {
  test('TC03 - Ürün arama sonuç döndürmeli', async ({ page }) => {
    const home = new HomePage(page);
    const products = new ProductsPage(page);

    await home.goto();
    await closeAdIfPresent(page);
    await home.goToProducts();
    await closeAdIfPresent(page);
    await products.searchProduct(testData.searchTerms.tops);
    await closeAdIfPresent(page);

    const count = await products.getProductCount();
    expect(count).toBeGreaterThan(0);
  });

  test('TC04 - Kids kategorisi görünür olmalı', async ({ page }) => {
    const home = new HomePage(page);

    await home.goto();
    await closeAdIfPresent(page);

    await expect(home.kidsCategory).toBeVisible();
  });
});