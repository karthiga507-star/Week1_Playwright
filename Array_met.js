//ARRAY
/*
Use push() to add elements into an array
2 Use pop() to remove the last element
3 Use shift() to remove the first element
4 Use unshift() to add an element at the beginning
5 Use includes() to check whether an element exists
6 Use indexOf() to find the position of an element
7 Use join() to convert array into string
8 Use reverse() to reverse the array
9 Use sort() to sort the array

*/
let str2=[100,'karthi',true,'chennai','Test engineer',67899.98];
str2.push('gg', 4);
console.log(str2);  //[ 100, 'karthi', true, 'chennai', 'Test engineer', 67899.98, 'gg', 4 ]

str2.pop();
console.log(str2); //[ 100, 'karthi', true, 'chennai', 'Test engineer', 67899.98, 'gg' ]

str2.unshift("UNI123","welcome"); //
console.log(str2); 

str2.shift();
console.log(str2); 

let str3=['s','g',44,'j',"welcome",5454.5];
let slice_arr=str3.slice(1,4);
console.log(slice_arr);

let arr_includes=str2.includes('welcome');
console.log(arr_includes);

let index_position=str3.indexOf(44);
console.log(index_position);

let join_arr=str3.join('-');
console.log(join_arr);

let reverse_arr=str2.reverse();
console.log(reverse_arr);

let str4=[2,6,44,22,990,446,224,98];
let sort_arr=str4.sort((a,b)=>a-b); //sorts in Ascending order
console.log(sort_arr);

let sort_arr1=str4.sort((a,b)=>b-a); //sorts in descending order
console.log(sort_arr1);

let splice_arr=str4.splice(2,3);
console.log(splice_arr);
console.log(str4);
