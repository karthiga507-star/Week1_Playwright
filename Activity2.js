/*Sanjeev(Testleaf) 26-12-2026 11:22 • 
Classroom Activity 2:
--------------------
Write the JS program to print duplicates in an array.
let num=[56,78,90,23,90,76,43,56]
let for(i=0;i<num.length;i++){
let for(j=i+1;j<num.length;j++){
if(){

}
}
}
*/
/*
print without duplicates
let num=[56,78,90,23,90,76,43,56];
let dup=[];
for(let i=0;i<num.length;i++)
{ 
    for(let j=i;j<num.length;j++)
    {
          if(num[i]===num[j])
            {
              if(!dup.includes(num[i])) 
              {   
                dup.push(num[i]);
            }     
          
    }   
} 


}
console.log(dup);*/

//print dupliate values
let num=[56,78,90,23,90,76,43,56];
let dup=[];
for(let i=0;i<=num.length;i++)
{ 
    for(let j=i+1;j<num.length;j++)
    {
        if(num[i]===num[j])
        {
          console.log(num[i]);  
    }

}
}  
    
