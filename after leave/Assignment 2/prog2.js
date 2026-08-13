function welcome() { 

    let num = arguments.length; 

    switch(num) 
    { 
        case 0: 
            console.log("Hello,Welcome"); 
            break; 
        case 1: 
            console.log(`Welcome to ${arguments[0]}`); 
            break; 
        case 2: 
            console.log(`Welcome to ${arguments[0]} ${arguments[1]}`); 
            break; 
        case 3: 
            console.log(`Welcome to ${arguments[0]} ${arguments[1]} ${arguments[2]}`); 
            break; 
        default: 
            console.log("Invalid statement"); 

    } 

} 

welcome(); 
welcome("Chinese"); 
welcome("Chinese","Ajay Kumar"); 
welcome("Chinese","Ajay Kumar","Gokul"); 

 