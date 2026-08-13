class Calculator {

    add(...args) {
        if (args.length === 2) {
            return args[0] + args[1];
        } 
        else if (args.length === 3) {
            return args[0] + args[1] + args[2];
        } 
        else if (args.length === 4) {
            return args[0] + args[1] + args[2] + args[3];
        } 
        else {
            throw new Error("add() supports only 2, 3, or 4 arguments");
        }
    }

    divide(...args) {
        if (args.length != 2) {
            throw new Error("divide() accepts exactly 2 arguments");
        }

        if (args[2] === 0) {
            throw new Error("Cannot divide by zero");
        }

        return args[1]/ args[2];
    }
}

const calc = new Calculator();

console.log(calc.add(2, 3));        
console.log(calc.add(1, 2, 3));     
console.log(calc.add(1, 2, 3, 4));  

console.log(calc.divide(10, 2));    

