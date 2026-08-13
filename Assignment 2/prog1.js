function findlargest(num1,num2,num3) 
{ 
const a = (num1 > num2) ? ((num1>num3) ? num1 : num3 ) : ((num2>num3) ? num2 : num3 ) 
return a; 
} 

const res = findlargest(45,23,53); 

console.log(`The Largest Number is ${res}`); 