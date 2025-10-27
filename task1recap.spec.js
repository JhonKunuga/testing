import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // =========================
  // SECTION 0: NAVIGATION
  // =========================
  await page.goto('file:///Users/aleksandre/Desktop/PlaywrightMidterm/midterm-practice.html');

  // =========================
  // SECTION 1: FORM FIELDS
  // =========================
  // username (XPath)
  await page.locator('xpath=//*[@id="user-name"]').click();
  await page.locator('xpath=//*[@id="user-name"]').fill('sandro');

  // password (CSS)
  await page.locator('css=input[type="password"]').click();
  await page.locator('css=input[type="password"]').fill('sandro123');

  // membership (XPath)
  await page.locator('xpath=//input[@name="membership" and @value="premium"]').check();

  // interests (CSS)
  await page.locator('css=input.interest-check[data-category="fiction"]').check();
  await page.locator('css=input.interest-check[data-category="science"]').check();

  // selects / dropdowns
  await page.locator('css=#language-dropdown').selectOption('spanish');
  await page.locator('xpath=//select[@name="experience"]').selectOption('intermediate');

  // =========================
  // SECTION 2: DRAG & DROP
  // =========================
  const modzravi = page.locator('.draggable');
  const zona = page.locator('#drop-zone');
  const count = await modzravi.count();

  for (let i = 0; i < count; i++) {
    await modzravi.nth(i).dragTo(zona);
  }

  // =========================
  // SECTION 3: (reserved)
  // =========================
  // -- your steps here if needed --

  // =========================
  // SECTION 4: CONFIRMATION

  // =========================
  page.once('dialog', async (dialog) => {
    console.log('Dialog message:', dialog.message());
    await dialog.accept('CONFIRM');
  });

  await page.getByRole('button', { name: 'Verify Account' }).click();


  await page.locator('#grid-container > div:nth-child(2)').click();
  await page.locator('#grid-container > div:nth-child(5)').click();
  await page.locator('#grid-container > div:nth-child(8)').click();

  await expect (page.locator('#grid-status')).toContainText('All required boxes clicked');
});