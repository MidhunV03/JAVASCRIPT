
let arr = ["Chinese","Ajay","Midhun"];

//traget input 
const input = document.getElementById("input");

//traget button 
const addStart = document.getElementById("addStart");
const addEnd = document.getElementById("addEnd");
const deleteStart = document.getElementById("deleteStart");
const deleteEnd = document.getElementById("deleteEnd");
const sort = document.getElementById("sort");
const forLoop = document.getElementById("forLoop");
const forEach = document.getElementById("forEach");
const forIn = document.getElementById("forIn");
const forOf = document.getElementById("forOf");
const seperator = document.getElementById("seperator");
const showDate = document.getElementById("showDate")

const date = new Date();
 
//function of addstart
addStart.addEventListener("click", ()=>{
    let value = input.value;
    if (value){
        arr.unshift(value)
        console.log(arr)
    }
})

addEnd.addEventListener("click",() =>{
    let value = input.value;
    if(value)
    {
        arr.push(value);
        console.log(arr);
    }
})

deleteStart.addEventListener('click',() =>{
    arr.shift();
    console.log(arr);
})

deleteEnd.addEventListener('click',() =>{
    arr.pop();
    console.log(arr);
})

sort.addEventListener('click',() =>{
    arr.sort();
    console.log(arr);
})

forLoop.addEventListener('click',()=>{
    
    console.log(" FOR LOOP ");
    for(let i=0;i<arr.length;i++)
    {
        console.log(arr[i]);
    }
})

forEach.addEventListener('click',()=>{
    
    console.log(" FOR EACH LOOP ");
    
    arr.forEach((i) =>{
        console.log(i);
    })
})

forIn.addEventListener('click',()=>{
    
    console.log(" FOR IN LOOP ");
    
    for(let i in arr)
    {
        console.log(arr[i]);
    }
})

forOf.addEventListener('click',()=>{
    
    console.log(" FOR OF LOOP ");
    
    for(i of arr)
    {
        console.log(i);
    }
})

seperator.addEventListener('click',() =>{
    console.log(arr.join(","))
})

showDate.addEventListener('click',()=>{
    console.log(date.toDateString());
    console.log(date.toTimeString());
})


