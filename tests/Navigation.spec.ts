import {test , expect } from '@playwright/test'
 
test('Navigational commands' , async({page, browser , context}) => {
 
    // launching of the browser with the url
 
    await page.goto('https://www.amazon.in/')
 
    await page.waitForTimeout(3000);
 
    await page.goBack();
 
    await page.waitForTimeout(3000);
 
    await page.goForward();
 
    await page.waitForTimeout(3000);
 
    await page.reload();
 
    await page.close();
 
    await browser.close();
 
    await context.close();
 
 
});
 
//Selenium              Playwright

//driver.close()   →    page.close()

//driver.quit()    →    browser.close()
 