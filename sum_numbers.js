/*Write a JavaScript program to find the total sum of all numbers present in an array.
Assignment Requirements:
1. Create an array with numeric values
2. Declare a variable to store the sum
3. Use a loop to iterate through the array
4. Add each element to the sum variable
5. Print the final sum
*/

let number=[6,65,7,2,90,23,77];
let sum=0;

for(let i=0;i<number.length;i++)
 {
    sum=sum+number[i];
} 
console.log(sum);
