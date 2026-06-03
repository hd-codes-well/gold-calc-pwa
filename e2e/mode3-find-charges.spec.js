import { test, expect } from '@playwright/test';

test.describe('Mode 3: Find Charges', () => {
  test('should calculate implied making charges when grand total, gold rate, and weight are provided', async ({ page }) => {
    await page.goto('/');

    // Switch to Mode 3
    await page.locator('#tab-mode3').click();
    await expect(page.locator('#tab-mode3')).toHaveClass(/bg-\[\#F2F2F7\]|dark\:bg-zinc-700/);

    // Fill inputs
    // Grand Total: 79310
    await page.locator('#in-grand-total').fill('79310');
    // Gold Rate: 7000
    await page.locator('#in-gold-rate').fill('7000');
    // Weight: 10 grams
    await page.locator('#in-weight').fill('10');

    // preGst = 79310 / 1.03 = 77000
    // goldValue = 7000 * 10 = 70000
    // makingValue = 77000 - 70000 = 7000
    // making percent = (7000 / 70000) * 100 = 10%

    const preGstText = await page.locator('#out-m3-pregst').textContent();
    expect(preGstText?.replace(/\s/g, '')).toContain('77,000');

    const minusGoldText = await page.locator('#out-m3-minus-gold').textContent();
    expect(minusGoldText?.replace(/\s/g, '')).toContain('70,000');

    const makingFlatText = await page.locator('#out-m3-making-flat').textContent();
    expect(makingFlatText?.replace(/\s/g, '')).toContain('7,000');

    const makingPercentText = await page.locator('#out-m3-making-percent').textContent();
    expect(makingPercentText?.replace(/\s/g, '')).toContain('10.00%');
  });
});
