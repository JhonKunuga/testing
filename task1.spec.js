import { test, expect } from '@playwright/test';



test('Midterm task 1', async ({ page }) => {


    //Section 1: User Registration
    await page.goto('file:///Users/aleksandre/Desktop/PlaywrightMidterm/midterm-practice.html');
    //Username
    await page.locator('xpath=//*[@id="user-name"]').click();
    await page.locator('xpath=//*[@id="user-name"]').fill("Aleksandre");
    //password 
    await page.locator('css=input[type="password"]').click();
    await page.locator('css=input[type="password"]').fill('aleksandre123');
    //membership type
    await page.locator('xpath=//input[@name="membership" and @value="premium"]').check();
    //interest
    await page.locator('css=input.interest-check[data-category="fiction"]').check();
    await page.locator('css=input.interest-check[data-category="science"]').check();
    //language
    await page.locator('css=#language-dropdown').selectOption('spanish');
    //experience
    await page.locator('xpath=//select[@name="experience"]').selectOption('intermediate');
     

    //section 2

    const draggables = page.locator('.draggable');   // find every draggable element
    const dropZone = page.locator('#drop-zone');     // the target zone
    
    const count = await draggables.count();          // count how many there are
    for (let i = 0; i < count; i++) {                // loop through all of them
      await draggables.nth(i).dragTo(dropZone);      // drag each one to the zone
    }


    //section 3

    //search box
    await page.locator('#table-search').fill('test');
    //sort
    await page.getByRole('button', { name: 'Sort by Price' }).click();
    //40$

await expect(
  page.locator("//td[contains(@class,'book-price')][number(translate(normalize-space(.), '$', '')) > 40]")
).toBeVisible();   
    
    const addFor1984 = page.locator(
        "//tr[.//td[@class='book-title' and text()='1984']]//button[contains(text(),'Add to Cart')]"
      );
    await addFor1984.click();
    
    
    //view detail
      const viewForTolkien=page.locator(
        "//tr[.//td[contains(@class,'book-author') and contains(text(),'Tolkien')]]//button[contains(text(),'View Details')]"
      );
      await viewForTolkien.click();

    //verify
      await expect(page.locator('#table-status')).toContainText('All required actions completed');





      //section 4

      page.once('dialog', async dialog => {
        console.log('Dialog message:', dialog.message());
        await dialog.accept('CONFIRM');

      });
      await page.getByRole('button', { name: 'Verify Account' }).click();
      //nth
      await page.locator('css=#grid-container > div:nth-child(2)').click();
      await page.locator('css=#grid-container > div:nth-child(5)').click();
      await page.locator('css=#grid-container > div:nth-child(8)').click(); 
      
      await expect (page.locator('#grid-status')).toContainText('All required boxes clicked');

    //   await page.waitForTimeout(10000000);    
})

