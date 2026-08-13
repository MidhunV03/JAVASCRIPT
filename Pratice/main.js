// const passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@#$&])[a-zA-Z0-9@#$&]{8,}$/
// let password = 'Midhun@2005'
// console.log(passwordPattern.test(password));

// const emailpattern = /^[A-Za-z]+[/d_]*@[a-z]{4,}\.[a-z]{2,}$/

// console.log("1. Script Start");

// setTimeout(() => {
//   console.log("2. setTimeout (Macrotask)");
// }, 0);

// Promise.resolve().then(() => {
//   console.log("3. Promise (Microtask)");
// });

// console.log("4. Script End");

// // const fetchDetails = new Promise((resolve , reject) => {



// // })

// fetch("http://localhost:3000/tasks")
//     .then(Response => {
//         if(!Response.ok)
//         {
//             throw new Error("DATA ERROR");
//         }
//         else
//         {
//             return Response.json();
//         }
//     })
//     .then(data => {
//         console.log(data);
//     })
//     .catch(Error => {
//         console.log(error.message);
        
//     })


//     function Student(name , age)
//     {
//         this.name = name;
//         this.age = age;

//         this.greet = function(){
//             console.log("hiii");
//         };
//     }

//     const  s1 = new Student("Midh",22);

//     console.log(s1.name);
//     console.log(s1.age);
// s1.greet();
    
// console.log("Start");

// setTimeout(() => {
//   console.log("Timer finished");
// }, 0);

// console.log("End");

// console.log("1. Script Start");

// setTimeout(() => {
//   console.log("2. setTimeout (Macrotask)");
// }, 0);

// Promise.resolve().then(() => {
//   console.log("3. Promise (Microtask)");
// });

// console.log("4. Script End");

class person{

    constructor(name , age)
    {
        this.name = name;
        this.age = age;
    }

    disp()
    {
        console.log("Parent class");
        return "Vishal";
        
    }

}

class Student extends person
{
    constructor(name,age,rollno)
    {
        super(name , age);
        this.rollno = rollno;
    }

    disp() {
        const display =  super.disp()
        console.log(this.name);
        console.log(this.age);
        console.log(this.rollno);
        
    }
}

const s = new Student("Midhun",22,31);

s.disp();

const arr = [1,2,3,4];

const [a,b] = arr;

console.log(a);
console.log(b);

const parentdiv = document.getElementById("containerdiv");
const div = document.createElement('div');

div.style.backgroundColor = "red";
div.style.width = "100px";
div.style.height = "100px";
div.style.marginTop = "60px";

parentdiv.append(div);

document.addEventListener('click',function(e){
    if(e.target.tagName === "LI")
    {
        console.log("Clicked")
        console.log(e.target.innerText) 
    }
});

  const form = document.getElementById('registrationForm');

  form.addEventListener('focusout', (event) => {
    if (event.target.tagName === 'INPUT') {
      validateField(event.target);
    }
  });

  function validateField(input) {
    const errorSpan = input.nextElementSibling;
    
    if (!input.checkValidity()) {
      errorSpan.textContent = input.validationMessage;
      input.classList.add('invalid');
    } else {
      errorSpan.textContent = '';
      input.classList.remove('invalid');
    }
  }

  // console.log(checkValidity)