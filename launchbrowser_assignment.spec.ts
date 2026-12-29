/* Task:
Your task is to launch two separate browser instances using Playwright:
1. Load Red Bus in an Edge browser instance and verify the page title and URL.
2. Load Flipkart in a Webkit browser instance and verify the page title and URL.
Preconditions:
1. Use Playwright to launch Edge and Webkit.
2. Create two separate browser instances.
3. Use the following URLs: o Red Bus: https://www.redbus.in o Flipkart:
https://www.flipkart.com
Requirements:
• Red Bus (Edge): o Load the home page and print the page title and current URL.
Flipkart (Webkit): o Load the home page and print the page title and current URL
*/
import {firefox,webkit,test} from "@playwright/test";

test("Launcing Firefox browser", async({ page })=>{
    let fire_browser=firefox.launch();
    let context=(await fire_browser).newContext();
    let page1=(await context).newPage();
    await page.goto("https://www.redbus.in/");
    
    const url=page.url();
    console.log(url);
   console.log(await page.title());

})

test("Launcing Webkit browser", async({ page })=>{
    let webkit_browser=webkit.launch();
    let context1=(await webkit_browser).newContext();
    let page2=(await context1).newPage();
    await page.goto("https://www.flipkart.com/");
    const url=page.url();
    console.log(url);
   console.log(await page.title());
})