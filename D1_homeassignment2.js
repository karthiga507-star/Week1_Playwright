/*
Declare a global variable and shadow it inside a function using both `var` and `let` to see how they behave
differently when printed.

1. Declare a const name as browserVersion (global)
2. Assign value as Chrome
3. Create a function by name getBrowserVersion
4. Create if condition inside function to check if browser is chrome, then
5. Declare a local variable (browserVersion) and print that variable inside function (outside block)
6. Call that function from the javascript

*/
//using var - printing inside and outside the block
const browserVersion='chrome';
function getBrowserVersion()
{
    let browserVersion='firefox';
var browser='edge';
    if(browserVersion==='chrome')
    {
       console.log("It is chrome browser",browserVersion);
    }
    else if(browserVersion==='firefox')
    {
        console.log("It is firefox browser", browserVersion);
    }
    else{
        console.log("It is edge browser", browser );
    }
}
 getBrowserVersion();
  console.log(" printing outside b1", browserVersion);
  //console.log(" printing outside b3", browser);

  