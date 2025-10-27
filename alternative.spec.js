// tests/alternatives.spec.js
// -------------------------------------------------------------
// EXAM-PREP: Alternative solutions for BOTH tasks (copy-paste ready)
// - Task A: Multi-tab navigation/switch/verify/close (3 variants)
// - Task B: Local form + table page actions (multiple locator variants)
// -------------------------------------------------------------

import { test, expect, chromium } from '@playwright/test';

/* =========================
   TASK A: MULTI-TAB WORKFLOW
   ========================= */

// Variant A1 — Straightforward: create context, 3 tabs, switch with bringToFront, verify, close in sequence
test('Task A • Variant A1 • Tabs + bringToFront + sequential close', async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext(); // isolated session

  const g = await context.newPage(); // Google
  const gh = await context.newPage(); // GitHub
  const wk = await context.newPage(); // Wikipedia

  await g.goto('https://www.google.com');
  await gh.goto('https://www.github.com');
  await wk.goto('https://www.wikipedia.org');

  // Focus Google and search
  await g.bringToFront();
  await g.locator('textarea[name="q"]').fill('Playwright automation');
  await g.keyboard.press('Enter');

  // Verify GitHub
  await gh.bringToFront();
  await expect(gh).toHaveURL(/github\.com/);

  // Verify Wikipedia title
  await wk.bringToFront();
  await expect(wk).toHaveTitle(/Wikipedia/i);

  // Close 1) Google, expect 2 tabs remain
  await g.close();
  expect(context.pages().length).toBe(2);

  // Close 2) GitHub, expect 1 tab remain (= Wikipedia)
  await gh.close();
  const pagesAfter = context.pages();
  expect(pagesAfter.length).toBe(1);
  await expect(pagesAfter[0]).toHaveURL(/wikipedia\.org/);

  // Cleanup
  await pagesAfter[0].close();
  await context.close();
  await browser.close();
});

// Variant A2 — No bringToFront: interact directly with page handles; plus parallel nav
test('Task A • Variant A2 • Direct handles + parallel nav', async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();

  const [g, gh, wk] = await Promise.all([context.newPage(), context.newPage(), context.newPage()]);
  await Promise.all([
    g.goto('https://www.google.com'),
    gh.goto('https://www.github.com'),
    wk.goto('https://www.wikipedia.org'),
  ]);

  await g.locator('textarea[name="q"]').fill('Playwright automation');
  await g.keyboard.press('Enter');

  await expect(gh).toHaveURL(/github\.com/);
  await expect(wk).toHaveTitle(/Wikipedia/i);

  await g.close();
  expect(context.pages().length).toBe(2);
  await gh.close();
  expect(context.pages().length).toBe(1);

  await context.close();
  await browser.close();
});

// Variant A3 — Verify via context.pages() order, and soft assertions
test('Task A • Variant A3 • pages() indexing + soft expects', async ({}, testInfo) => {
  const browser = await chromium.launch();
  const context = await browser.newContext();

  const p1 = await context.newPage();
  const p2 = await context.newPage();
  const p3 = await context.newPage();

  await p1.goto('https://www.google.com');
  await p2.goto('https://www.github.com');
  await p3.goto('https://www.wikipedia.org');

  // Soft checks
  await expect.soft(p2).toHaveURL(/github\.com/);
  await expect.soft(p3).toHaveTitle(/Wikipedia/);

  // Close in sequence with page list bookkeeping
  let pages = context.pages();
  await pages[0].close(); // Google
  pages = context.pages();
  expect(pages.length).toBe(2);

  await pages[0].close(); // GitHub (since index shifted)
  pages = context.pages();
  expect(pages.length).toBe(1);
  await expect(pages[0]).toHaveURL(/wikipedia\.org/);

  await context.close();
  await browser.close();
});


/* =========================================================
   TASK B: LOCAL FORM + TABLE PAGE (multiple locator methods)
   Page assumptions (from your midterm):
   - file:///.../midterm-practice.html
   - #user-name, input[type="password"]
   - radio membership premium
   - checkboxes .interest-check[data-category="fiction/science"]
   - #language-dropdown, select[name="experience"]
   - .draggable items -> #drop-zone
   - Button "Verify Account" triggers a dialog -> accept('CONFIRM')
   - Table with rows including:
       <td class="book-title">1984</td>
       <button class="btn btn-sm btn-primary add-cart-btn">Add to Cart</button>
   ========================================================= */

// Variant B1 — Keep your exact locators (XPath/CSS) but fully structured + dialog
test('Task B • Variant B1 • Your original locators structured', async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  // NOTE: If using local file, enable "Allow access to file URLs" for extensions,
  // but Playwright itself can open file:// fine.
  await page.goto('file:///Users/aleksandre/Desktop/PlaywrightMidterm/midterm-practice.html');

  // username (XPath)
  await page.locator('xpath=//*[@id="user-name"]').fill('sandro');

  // password (CSS)
  await page.locator('css=input[type="password"]').fill('sandro123');

  // membership (XPath)
  await page.locator('xpath=//input[@name="membership" and @value="premium"]').check();

  // interests (CSS)
  await page.locator('css=input.interest-check[data-category="fiction"]').check();
  await page.locator('css=input.interest-check[data-category="science"]').check();

  // selects / dropdowns
  await page.locator('css=#language-dropdown').selectOption('spanish');
  await page.locator('xpath=//select[@name="experience"]').selectOption('intermediate');

  // Drag & Drop all .draggable into #drop-zone
  const items = page.locator('.draggable');
  const zone = page.locator('#drop-zone');
  for (let i = 0; i < await items.count(); i++) {
    await items.nth(i).dragTo(zone);
  }

  // Add to cart — XPath anchored to row (1984)
  const addFor1984_XPath = page.locator("//tr[.//td[@class='book-title' and normalize-space()='1984']]//button[contains(text(),'Add to Cart')]");
  await addFor1984_XPath.click();

  // Verify button becomes ✓ Added (anchored to row)
  const addedBtn_XPath = page.locator("//tr[.//td[@class='book-title' and normalize-space()='1984']]//button[contains(normalize-space(.),'✓ Added')]");
  await expect(addedBtn_XPath).toBeVisible();

  // Dialog preparation
  page.once('dialog', async (dialog) => {
    await dialog.accept('CONFIRM');
  });

  // Confirmation steps
  await page.getByRole('button', { name: 'Verify Account' }).click();
  await page.getByText('2', { exact: true }).click();
  await page.locator('#grid-container').getByText('5', { exact: true }).click();
  await page.locator('#grid-status').click();

  await context.close();
  await browser.close();
});

// Variant B2 — Playwright-first selectors (role, :has(), hasText) for stability
test('Task B • Variant B2 • Playwright :has() and roles', async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('file:///Users/aleksandre/Desktop/PlaywrightMidterm/midterm-practice.html');

  // username / password by accessible name or id
  await page.getByLabel('Username', { exact: false }).or(page.locator('#user-name')).fill('sandro');
  await page.locator('input[type="password"]').fill('sandro123');

  // membership radio by value
  await page.locator('input[name="membership"][value="premium"]').check();

  // interests via data-category
  await page.locator('input.interest-check[data-category="fiction"]').check();
  await page.locator('input.interest-check[data-category="science"]').check();

  // selects
  await page.locator('#language-dropdown').selectOption({ value: 'spanish' });
  await page.locator('select[name="experience"]').selectOption({ value: 'intermediate' });

  // drag & drop
  for (const el of await page.$$('.draggable')) {
    await (await el.asElement()).dragTo(await page.$('#drop-zone'));
  }

  // Add to cart — CSS with :has()
  const addFor1984_CSSHas = page.locator(
    'tr:has(td.book-title:has-text("1984")) button:has-text("Add to Cart")'
  );
  await addFor1984_CSSHas.click();

  // Verify ✓ Added — CSS with :has()
  const added_CSSHas = page.locator(
    'tr:has(td.book-title:has-text("1984")) button:has-text("✓ Added")'
  );
  await expect(added_CSSHas).toBeVisible();

  // Dialog
  page.once('dialog', async d => { await d.accept('CONFIRM'); });

  await page.getByRole('button', { name: 'Verify Account' }).click();
  await page.getByRole('button', { name: '2' }).click();
  await page.locator('#grid-container').getByText('5', { exact: true }).click();
  await page.locator('#grid-status').click();

  await context.close();
  await browser.close();
});

// Variant B3 — Mixed: CSS ids/classes, XPath for numeric price > 40, and assertions
test('Task B • Variant B3 • Mixed selectors + price filter', async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('file:///Users/aleksandre/Desktop/PlaywrightMidterm/midterm-practice.html');

  await page.locator('#user-name').fill('sandro');
  await page.locator('input[type="password"]').fill('sandro123');
  await page.locator('input[name="membership"][value="premium"]').check();
  await page.check('input.interest-check[data-category="fiction"]');
  await page.check('input.interest-check[data-category="science"]');
  await page.selectOption('#language-dropdown', 'spanish');
  await page.selectOption('select[name="experience"]', 'intermediate');

  // Add to cart by text-only XPath in same row
  await page.locator("//tr[.//td[normalize-space()='1984']]//button[normalize-space()='Add to Cart']").click();

  // Assert at least one price cell > $40 (XPath numeric trick)
  const pricesOver40 = page.locator("//td[contains(@class,'book-price')][number(translate(normalize-space(.), '$', '')) > 40]");
  await expect(pricesOver40).toHaveCountGreaterThan(0); // (Playwright 1.46+: toHaveCountGreaterThan)
  // If older Playwright: manual count
  // expect(await pricesOver40.count()).toBeGreaterThan(0);

  // Dialog acceptance
  page.once('dialog', async d => { await d.accept('CONFIRM'); });
  await page.getByRole('button', { name: 'Verify Account' }).click();
  await page.getByText('2', { exact: true }).click();
  await page.locator('#grid-container >> text=5').click();
  await page.locator('#grid-status').click();

  await context.close();
  await browser.close();
});