class person{
    constructor(name)
    {
        this.name = name;
    }
}
class Employee extends person
{
    constructor(name,emp_id)
    {
        super(name);
        this.emp_id = emp_id;
    }
}
class Manager extends Employee
{
    constructor(name,emp_id,salary)
    {
        super(name,emp_id);
        this.salary = salary;
    }

    displayEmployee()
    {
        console.log(this.name);
        console.log(this.emp_id);
        console.log(this.salary);
    }
}

const m1 = new Manager("CHINESE",16,45000)
m1.displayEmployee();