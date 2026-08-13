class Employee
{
    constructor(id,name,DOJ)
    {
        this.id= id;
        this.name = name;
        this.DOJ = DOJ;
    }

    displayEmp()
    {
        console.log(this.id);
        console.log(this.name);
        console.log(this.DOJ);
        console.log(this.department);
    }
}
class manager extends employee
{
    constructor(id,name,DOJ,department)
    {
        super(id,name,DOJ);
        this.department = department;
    }
}

const emp1 = new manager(101,"CHINESE","13/09/2025","CS");
emp1.displayEmp();

console.log("ENd..................")

class shape
{
    area()
    {
        return 0;
    }
}
class circle extends shape
{   
    constructor(radius)
    {
        super();
        this.r = radius;
    }
    area()
    {
       console.log("THE AREA OF CIRCLE IS : ",(3.1415 * this.r * this.r).toFixed(0))
    }
}
class rectangle extends shape
{

    constructor(len,wid)
    {
        super();
        this.l = len;
        this.w = wid;
    }

    area()
    {
        console.log("THE AREA OF RECTANGLE IS : ",(this.l*this.w).toFixed(0));
    }

}

const c1 = new circle(3);
c1.area();
const r1 = new rectangle(2,4);
r1.area()

console.log("ENd..................")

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