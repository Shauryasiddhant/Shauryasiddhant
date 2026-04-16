import { test, expect } from '@playwright/test';

test('complete biology quiz', async ({ page }) => {
  await page.goto('http://localhost:5173');

  // Start Screen
  await expect(page.locator('h1')).toContainText('NEET Mastery Quiz');
  await page.click('button:has-text("Biology")');

  // Quiz Screen - Question 1
  // Subject is uppercase due to CSS
  await expect(page.locator('text=BIOLOGY')).toBeVisible();
  await page.click('button:has-text("Mitochondria")');

  // Question 2
  await page.click('button:has-text("Angiosperms")');

  // Question 3
  await page.click('button:has-text("Adrenaline")');

  // Question 4
  await page.click('button:has-text("Nephron")');

  // Question 5
  await page.click('button:has-text("S phase")');

  // Results Screen
  await expect(page.locator('h2')).toContainText('Quiz Completed!');
  await expect(page.locator('text=5/5')).toBeVisible();
  await expect(page.locator('text=100%')).toBeVisible();

  // Restart
  await page.click('button:has-text("Try Another Subject")');
  await expect(page.locator('h1')).toContainText('NEET Mastery Quiz');
});
