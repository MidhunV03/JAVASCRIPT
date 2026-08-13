const car ={
    Brand : 'BMW',
    model : 'E30',
    year : '1998'
}

function displayCar()
{
    console.log(`THE CAR BRAND IS ${car.Brand} AND THE MODEL NAME IS ${car.model} WHICH WAS MADE IN YEAR ${car.year}`);
}

displayCar();

const book = new Object({
    Title : "Pride and Prejudice",
    Author : "Jane Austen",
    Price : 299
});


function displayBook()
{
    console.log(`THE TITLE OF THE BOOK IS ${book.Title} AND THE AUTHOR NAME IS ${book.Author} WHICH WAS PRICED FOR $${book.Price}`);
}

displayBook()


function person(name,gender,dob)
{   
    this.name = name;
    this.gender = gender;
    this.dob = dob;

    let today = new Date();
    let birthDate = new Date(this.dob);

    let age = today.getFullYear() - birthDate.getFullYear();

    let m = today.getMonth() - birthDate.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate()))
    {
        age = age-1;
    }
    
    console.log("Name : ",name);
    console.log("Gender : ",gender);
    console.log("DOB : ",dob);
    console.log("AGE : ",age);
}

let p1 = person("Chinese","Female","2005-09-13");
let p2 = person("Midhun","Male","2005-09-03");
let p3 = person("Arthur","Male","1979-03-28");

const product = {
    details : function(id,name,quantity,price)
    {
        this.id = id;
        this.name = name;
        this.quantity = quantity;
        this.price = price;
    },   
    calculate : function(){
        this.total = this.price * this.quantity;
        this.discount = this.total * 0.20;
        this.payable = this.total - this.discount;
    },
    displayAmt : function()
    {
        console.log(`PRODUCT ID: ${this.id}`);
        console.log(`PRODUCT Name: ${this.name}`);
        console.log(`PRODUCT'S Price per unit: Rs.${this.price}`);
        console.log(`Quantity: ${this.quantity}`);
        console.log(`Total Amount: Rs.${this.total}`);
        console.log(`Discount (20%): Rs.${this.discount}`);
        console.log(`Payable Amount: Rs.${this.payable}`);
    }
};

const Products = Object.create(product);
Products.details(101,"Phone",2,500);
Products.calculate();
Products.displayAmt();

class Student
{
    constructor(id,name,...marks)
    {
        this.id = id;
        this.name = name;
        this.marks = marks;
    }

    displayStudent()
    {
        console.log(`Student id : ${this.id}`);
        console.log(`Student Name : ${this.name}`);
        console.log(`Student MARKS : ${this.marks}`);
    }
}

const s1 = new Student(16,"CHINESE",[91,93,86,76]);
s1.displayStudent();