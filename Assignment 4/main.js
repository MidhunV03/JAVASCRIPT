// class Vehicle
// {

//     constructor ()
//     {
//         if(this.constructor == Vehicle)
//         {
//             throw new Error("Cannot instantiate abstract class");
//         }
//     }

//     startEngine()
//     {
//         throw new Error("Method must be implemented")
//     }
// }

// const v1 = new Vehicle();
// v1.startEngine;

// class Vehicle
// {
//     constructor ()
//     {
//         if(this.constructor == Vehicle)
//         {
//             throw new Error("Cannot instantiate abstract class");
//         }
//     }

//     startEngine()
//     {
//         throw new Error("Method must be implemented")
//     }
// }
// class car extends Vehicle
// {
//     startEngine()
//     {
//         console.log("Method Implemented in Car class")
//     }
// }
// class bike extends Vehicle
// {
//     startEngine()
//     {
//         console.log("Method Implemented in bike class")
//     }
// }
// const c = new car();
// c.startEngine();

// const b = new bike();
// b.startEngine();

class person{
    constructor(name,DOB,address)
    {
        if (this.constructor == person) {
            throw new Error("Cannot instantiate abstract class Person");
        }
        this.name = name;
        this.DOB = new Date(DOB);
        this.address = address;
    }
    display()
    {
        throw new Error("METHOD MUST BE IMPLEMENTED");
    }
}
class Employee extends person
{
    constructor(name,DOB,address,DOJ,department)
    {
        super(name,DOB,address)
        this.DOJ = new Date(DOJ);
        this.department = department;
    }
    calculateAge() {
        const today = new Date();
        return today.getFullYear() - this.DOB.getFullYear();
    }
    calculateExperience() {
        const today = new Date();
        return today.getFullYear() - this.DOJ.getFullYear();
    }
    display() {
        console.log(`Name: ${this.name}`);
        console.log(`DOB: ${this.DOB.toDateString()}`);
        console.log(`Address: ${this.address}`);
        console.log(`DOJ: ${this.DOJ.toDateString()}`);
        console.log(`Department: ${this.department}`);
        console.log(`Age: ${this.calculateAge()} years`);
        console.log(`Experience: ${this.calculateExperience()} years`);
    }
}

const e1 = new Employee("CHINESE","2005-09-13","CBE","2024-09-13","CS");
e1.display();