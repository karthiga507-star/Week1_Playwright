/*Given a string s consisting of words and spaces, return the length of the last word in the string.*/
/*
let s="Playwright Automation";
console.log(s.length);

//Example:1
/*1. Split the string into an array of words.
2. Find the last word in the array.
3. Calculate the length of this word
*/
let s="Playwright Automation";
let split_arr=s.split('');
console.log(split_arr);
let length=split_arr.length;
console.log("length of array",length);
let reverse=split_arr.reverse().slice(0,1);
console.log("last word in array", reverse);

/*Example:2
1. Trim the String
2. Split the String into Words
3. Identify the Last Word
4. Calculate the Length of the Last Word
5. Return the length*/

let string_prac= ()=>{

let t="Hello  World ";
let trim_t=t.trim();
let trim_t1=t.trimStart();
let trim_t2=t.trimEnd();
console.log(trim_t);
console.log(trim_t1);
console.log(trim_t2);

//2. Split the String into Words
let split_words=trim_t.split(" ");
console.log("split words: ", split_words);

//3. Identify the Last Word
let last_word=trim_t.slice(7,12);
console.log("last words: ", last_word);

//4. Calculate the Length of the Last Word
let word_len=last_word.length;
console.log("length words: ", word_len);
}
string_prac();

/*Example:3
1. Remove spaces and convert all letters to the same case
2. Sort the Characters
3. Compare Sorted Strings
4. Return the Result*/

//1. Remove spaces and convert all letters to the same case
let d="Playwright learning";
let remove_spa=d.trim().split('');
console.log(remove_spa);

let sort=remove_spa.sort((a,b)=>b-a);
console.log(sort);

if(remove_spa===sort)
{
   console.log("both are equal");
}
else
 {
  console.log("Not equal");
 }  