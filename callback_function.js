/*Assignment Steps:
1. Declare a global variable browser and assign it the value "Chrome".
o Example: let browser = "Chrome";
2. Create a function named checkBrowserVersion that accepts a callback function as an
argument:
o Use setTimeout to simulate a delay (like waiting for data from a server).
o After the delay (2 seconds), invoke the callback function and pass the browser value to it.
3. Write a callback function that logs the browser version to the console when invoked.
4. Call checkBrowserVersion and pass the callback function to it. o The callback should print the
browser version after the 2-second delay. 

 setTimeout(() => {

        let browser = "Chrome";

        callback(browser);

    }, 2000);


*/

let browsername1="Chrome";
let browsername2="Firefox";
function checkBrowserVersion(browser1,browser2)
{
   console.log("Browser Launch");
   setTimeout(()=>{
   browser1();
   browser2();
   }, 2000); 
}

function browser1(){
    console.log(`Browser version using callback: ${browsername1} browser`);
}

function browser2()
{
    console.log(`Browser version using callback: ${browsername2} browser`);
}
checkBrowserVersion(browser1,browser2);