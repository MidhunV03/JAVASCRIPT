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
