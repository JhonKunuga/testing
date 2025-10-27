import { test, chromium, expect } from '@playwright/test';

test('multi-tab navigation and cleanup', async () => {
  // ============================
  // 1️⃣ Launch & Create Context
  // ============================
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext(); // isolated session

  // ============================
  // 2️⃣ Create Tabs & Navigate
  // ============================
  const tab1 = await context.newPage(); // Google
  const tab2 = await context.newPage(); // GitHub
  const tab3 = await context.newPage(); // Wikipedia

  await tab1.goto('https://www.google.com');
  await tab2.goto('https://www.github.com');
  await tab3.goto('https://www.wikipedia.org');

  // ============================
  // 3️⃣ Switch Between Tabs
  // ============================
  // Tab 1: Google
  await tab1.bringToFront();
  const searchBox = tab1.locator('textarea[name="q"]'); // works for new Google UI
  await searchBox.fill('Playwright automation');
  await searchBox.press('Enter');

  // Tab 2: GitHub
  await tab2.bringToFront();
  await expect(tab2).toHaveURL(/github\.com/);

  // Tab 3: Wikipedia
  await tab3.bringToFront();
  await expect(tab3).toHaveTitle(/Wikipedia/);

  // ============================
  // 4️⃣ Close Tabs in Sequence
  // ============================
  // Close Tab 1 (Google)
  await tab1.close();
  let pages = context.pages();
  expect(pages.length).toBe(2);
  console.log('✅ After closing Google, tabs open:', pages.length);

  // Close Tab 2 (GitHub)
  await tab2.close();
  pages = context.pages();
  expect(pages.length).toBe(1);
  console.log('✅ After closing GitHub, tabs open:', pages.length);

  // Verify the remaining tab is Wikipedia
  await expect(pages[0]).toHaveURL(/wikipedia\.org/);

  // ============================
  // 5️⃣ Cleanup
  // ============================
  // Close remaining tab (Wikipedia)
  await pages[0].close();

  // Close context (isolated session)
  await context.close();

  // Close browser
  await browser.close();

  console.log('🧹 All tabs, context, and browser closed successfully!');
});

//npx playwright test
//npx playwright test tests/task1.spec.js
//npx playwright test --headed
 //npx playwright test --project=chromium
// npx playwright test --project=firefox
// npx playwright test --project=webkit
//npx playwright codegen https://www.google.com




