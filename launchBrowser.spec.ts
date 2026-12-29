import {chromium,test} from "@playwright/test"

test('learn to launch browser', async()=>{
      let browser=await chromium.launch(); //--> open in incognito mode
      let context=await browser.newContext(); //works in isolated env -- no ahe ookies in  incognito window
      let page=await context.newPage();
  //these are inbuilt methods no need to write for every program.
    await page.goto('https://amazon.in');
    //url of the page
   console.log(page.url());
    const url=page.url();
    console.log(url);
  page.waitForLoadState('domcontentloaded');
//title
console.log(await page.title());
})
//page fixture - inbuilt playwright fixture that provides a fresh browser tab for each 
// test automatically, so we an diretly perform actions actually creating browser, context,page 