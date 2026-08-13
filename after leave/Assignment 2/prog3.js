function calculate(x,y) {

    if(typeof x == "number" && typeof y == "number")
    {
        return x+y;
    }
    else if(typeof y == "string" && typeof y == "string")
    {
        return x + y;
    }
    else
    {
        console.log("Invalid")
    }

   
}

console.log(calculate(54,2));
console.log(calculate("hi","hello"));




