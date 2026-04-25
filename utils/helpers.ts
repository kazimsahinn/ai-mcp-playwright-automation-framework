import { Page } from '@playwright/test';

export async function closeAdIfPresent(page: Page) {
  try {
    // Reklam iframe'i varsa kapat
    const adModal = page.locator('div#adplus-anchor');
    if (await adModal.isVisible({ timeout: 3000 })) {
      await page.keyboard.press('Escape');
    }

    // Sağ alt köşedeki reklam banner'ı
    const adBanner = page.frameLocator('iframe[id^="aswift"]').locator('div#dismiss-button');
    if (await adBanner.isVisible({ timeout: 3000 })) {
      await adBanner.click();
    }
  } catch {
    // Reklam yoksa devam et
  }
}