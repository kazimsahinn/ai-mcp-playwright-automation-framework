import { test, expect } from '@playwright/test';

test.describe('API Tests', () => {
  test('TC05 - Ürünler listesi API 200 dönmeli', async ({ request }) => {
    const response = await request.get('https://automationexercise.com/api/productsList');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);
  });

  test('TC06 - Brandler listesi API 200 dönmeli', async ({ request }) => {
    const response = await request.get('https://automationexercise.com/api/brandsList');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.brands.length).toBeGreaterThan(0);
  });
});