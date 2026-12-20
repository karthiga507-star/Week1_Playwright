/*Testleaf Trainer 20-12-2026 11:31 • 
Classroom Activity 1:
--------------------

1. Write a JavaScript program to print numbers that are divisible by '5' 
from 1 to 50
2. Print odd number from 1 to 20 */

let a=50;
function divi()
{
for(let i=1;i<=a;i++)
{
    if(i%5===0)
    {
        console.log("Number divisible by 5",i);
    } 
    else
    {
        //console.log("Number not divisible by 5",i);
    }

}
}

divi();



let s=20;

function prime()
{
    for(let i=1;i<=20;i++)
    {    
       if((i%2)!=0)
       {
        console.log("print the odd number: ", i);
       } 
        
        }}
      prime();  