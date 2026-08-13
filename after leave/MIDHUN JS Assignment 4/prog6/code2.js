
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    display() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}

class Student extends Person {
    constructor(name, age, result, grade) {
        super(name, age);
        this.result = result;
        this.grade = grade;
    }

    display() {
        super.display();
        console.log("Result:", this.result);
        console.log("Grade:", this.grade);
    }
}

class Employee extends Person {
    constructor(name, age, department, salary) {
        super(name, age);
        this.department = department;
        this.salary = salary;
    }

    display() {
        super.display();
        console.log("Department:", this.department);
        console.log("Salary:", this.salary);
    }
}

const student1 = new Student("Midhun", 20, "Pass", "A");
const employee1 = new Employee("DHARUN", 30, "IT", 50000);

student1.display();

employee1.display();