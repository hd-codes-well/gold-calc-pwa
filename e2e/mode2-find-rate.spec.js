import { test, expect } from '@playwright/test';

test.describe('Mode 2: Find Rate', () => {
  test('should calculate gold rate when grand total, weight, and percent making charges are provided', async ({ page }) => {
    await page.goto('/');

    // Switch to Mode 2
    await page.locator('#tab-mode2').click();
    await expect(page.locator('#tab-mode2')).toHaveClass(/bg-\[\#F2F2F7\]|dark\:bg-zinc-700/);

    // Fill inputs
    // Grand Total: 79310
    await page.locator('#in-grand-total').fill('79310');
    // Weight: 10 grams
    await page.locator('#in-weight').fill('10');
    // Making Charges: 10%
    await page.locator('#in-making-charges').fill('10');

    // preGst = 79310 / 1.03 = 77000
    // goldValue = 77000 / 1.10 = 70000
    // makingValue = 7000
    // rate = 70000 / 10 = 7000

    const preGstText = await page.locator('#out-m2-pregst').textContent();
    expect(preGstText?.replace(/\s/g, '')).toContain('77,000');

    const minusMakingText = await page.locator('#out-m2-minus-making').textContent();
    expect(minusMakingText?.replace(/\s/g, '')).toContain('7,000');

    const impliedGoldText = await page.locator('#out-m2-implied-gold').textContent();
    expect(impliedGoldText?.replace(/\s/g, '')).toContain('70,000');

    const rateText = await page.locator('#out-m2-rate').textContent();
    expect(rateText?.replace(/\s/g, '')).toContain('7,000');
  });

  test('should calculate gold rate when flat making charges are provided', async ({ page }) => {
    await page.goto('/');

    await page.locator('#tab-mode2').click();
    
    // Fill inputs
    // Grand Total: 73645
    await page.locator('#in-grand-total').fill('73645');
    // Weight: 10 grams
    await page.locator('#in-weight').fill('10');
    
    // Flat Making Charges: 1500
    await page.locator('#btn-mc-flat').click();
    await page.locator('#in-making-charges').fill('1500');

    // preGst = 73645 / 1.03 = 71500
    // flat making = 1500
    // goldValue = 71500 - 1500 = 70000
    // rate = 70000 / 10 = 7000

    const preGstText = await page.locator('#out-m2-pregst').textContent();
    expect(preGstText?.replace(/\s/g, '')).toContain('71,500');

    const impliedGoldText = await page.locator('#out-m2-implied-gold').textContent();
    expect(impliedGoldText?.replace(/\s/g, '')).toContain('70,000');

    const rateText = await page.locator('#out-m2-rate').textContent();
    expect(rateText?.replace(/\s/g, '')).toContain('7,000');
  });
});
