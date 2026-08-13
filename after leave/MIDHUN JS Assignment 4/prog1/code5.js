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