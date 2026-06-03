import { test, expect } from '@playwright/test';

test.describe('Localization (i18n)', () => {
  test('should change UI text when language is switched', async ({ page }) => {
    // Navigate to the app
    await page.goto('/');

    // Verify default english text exists
    const mode1Text = await page.locator('#tab-mode1').textContent();
    expect(mode1Text).toBe('Calculate Total');

    // Switch to Hindi
    await page.locator('#lang-selector').selectOption('hi');

    // Verify text updated to Hindi
    // In Hindi, modeTotal is usually 'कुल गणना करें' or similar.
    // Instead of hardcoding exact Hindi (unless we know the dictionary), 
    // we can just check that the text changed from 'Calculate Total'.
    // But since Playwright uses the real browser, let's just check that it is NOT English.
    const newMode1Text = await page.locator('#tab-mode1').textContent();
    expect(newMode1Text).not.toBe('Calculate Total');
    expect(newMode1Text?.length).toBeGreaterThan(0);
    
    // Switch to Gujarati
    await page.locator('#lang-selector').selectOption('gu');
    const guMode1Text = await page.locator('#tab-mode1').textContent();
    expect(guMode1Text).not.toBe('Calculate Total');
    expect(guMode1Text).not.toBe(newMode1Text); // Should differ from Hindi
  });
});