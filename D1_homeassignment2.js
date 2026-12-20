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
//using var - printing inside and outside the block
var browserVersion='chrome';
function getBrowserVersion1()
{
   // let browserVersion='firefox';

    if(true)
    {
        var browserVersion='firefox';
       console.log("inside block1 ", browserVersion);
       console.log("It is firefox browser1",browserVersion);
    }
    
   console.log("outside block1 ", browserVersion);
}
 getBrowserVersion1();
  console.log(" printing outside funtion1", browserVersion);

//------------------------------------------------

  //using let - printing inside and outside the block
let browserVersion1='chrome';
function getBrowserVersion2()
{
   // let browserVersion='firefox';

    if(true)
    {
        let browserVersion1='firefox';
       console.log("inside block2 ", browserVersion1);
       console.log("It is firefox browser2",browserVersion1);
    }
    
   console.log("outside block2 ", browserVersion1);
}
 getBrowserVersion2();
  console.log(" printing outside funtion2", browserVersion1);



//--------------------------------------------------------

//using const - printing inside and outside the block
const browserVersion2='chrome';
function getBrowserVersion3()
{
   // let browserVersion='firefox';

    if(true)
    {
        const browserVersion2='firefox';
       console.log("inside block 3", browserVersion2);
       console.log("It is firefox browser3",browserVersion2);
    }
    
   console.log("outside block 3", browserVersion2);
}
 getBrowserVersion3();
  console.log(" printing outside funtion3", browserVersion2);


  
