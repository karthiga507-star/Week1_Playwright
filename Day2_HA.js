/*
Assignment Details:
Create and call two JavaScript functions: `launchBrowser` with `if-else` for browser launch messages, and
`runTests` with `switch` for test type messages.
Assignment Requirements:
Create two functions : launchBrowser, runTests where,
 a) launchBrowser need to take input as browserName (string) and do not return any
 - use if-else (chrome or otherwise)
 - Print the value
 b) runTests need to take input as testType (string) and do not return any
 - use switch case (smoke, sanity, regression, default (smoke))
 - Print the values
Call that function from the javascript
*/

function launchBrowser()
{
    let browserName='chrome';
    if(browserName==='chrome')
    {
    console.log(`It is chrome browser ${browserName}`);
    }
    else
    {
        console.log("It is diff browser");
    }
}

function runTests()
{
    let testType='smoke';
    switch (testType)
    {
        case "sanity":
           console.log("It is sanity"); 
          break;
        case "smoke":
           console.log("It is smoke");  
          break;   
        case "regression":
           console.log("It is regression");  
          break;   
        default:  
        console.log("It is default"); 
    }
}
 launchBrowser();
 runTests();

