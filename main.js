
let arr = ["Chinese","Ajay","Midhun"];

//traget input 
const input = document.getElementById("input");

//traget button 
const addStart = document.getElementById("addStart");

//function of addstart
addStart.addEventListener("click", ()=>{
    let value = input.value;
    if (value){
        arr.unshift(value)
        console.log(arr)
    }
})

const addEnd = document.getElementById("addEnd");

addEnd.addEventListener("click",() =>{
    let value = input.value;
    if(value)
    {
        arr.push(value);
        console.log(arr);
    }
})