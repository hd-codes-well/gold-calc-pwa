import { test, expect } from '@playwright/test';

test.describe('Calculator Critical Path (Mode 1)', () => {
  test('should calculate total automatically when inputs are filled', async ({ page }) => {
    // Navigate to the app
    await page.goto('/');

    // Ensure we are on Mode 1 by default (Total Calculator)
    await expect(page.locator('#tab-mode1')).toHaveClass(/bg-\[\#F2F2F7\]|dark\:bg-zinc-700/);

    // Fill inputs
    // 10 grams
    await page.locator('#in-weight').fill('10');
    
    // 7000 per gram (70,000 for 10 grams)
    await page.locator('#in-gold-rate').fill('7000');
    
    // 10% making charges
    await page.locator('#in-making-charges').fill('10');

    // Wait for the DOM to update automatically
    // The outputs format to currency, so it might include commas: '₹ 70,000' etc.
    
    // Validate Subtotals & Grand Total
    const goldValueText = await page.locator('#out-m1-gold').textContent();
    expect(goldValueText?.replace(/\s/g, '')).toContain('70,000'); // 10 * 7000
    
    const makingChargesText = await page.locator('#out-m1-making').textContent();
    expect(makingChargesText?.replace(/\s/g, '')).toContain('7,000'); // 10% of 70,000
    
    const subtotalText = await page.locator('#out-m1-subtotal').textContent();
    expect(subtotalText?.replace(/\s/g, '')).toContain('77,000'); // 70000 + 7000
    
    const gstText = await page.locator('#out-m1-gst').textContent();
    expect(gstText?.replace(/\s/g, '')).toContain('2,310'); // 3% of 77,000
    
    const grandTotalText = await page.locator('#out-m1-grand').textContent();
    expect(grandTotalText?.replace(/\s/g, '')).toContain('79,310');
  });

  test('should update making charges when switching type (Percent -> Flat)', async ({ page }) => {
    await page.goto('/');

    await page.locator('#in-weight').fill('10');
    await page.locator('#in-gold-rate').fill('7000');
    
    // Set 1500 as flat making charge
    await page.locator('#btn-mc-flat').click();
    await page.locator('#in-making-charges').fill('1500');

    // Subtotal: 70000 + 1500 = 71500
    // GST: 3% of 71500 = 2145
    // Grand: 73645
    
    const grandTotalText = await page.locator('#out-m1-grand').textContent();
    expect(grandTotalText?.replace(/\s/g, '')).toContain('73,645');
  });
});