class mathHelper
{
    static add(x,y)
    {
        let addValue = x + y;
        console.log(addValue);
    }

    static multiple(x,y)
    {
        let multipleValue =  x * y;
        console.log(multipleValue);
    }
}

mathHelper.add(10,20);
mathHelper.multiple(10,20);

console.log("ENd..................")

class student
{
    static pcount=0;
    static fcount=0;
    constructor(id,name,m1,m2,m3)
    {
        this.id = id;
        this.name = name;
        this.m1 = m1;
        this.m2 = m2;
        this.m3 = m3;
    }
    
    calculate()
    {
        this.total = this.m1 + this.m2 + this.m3;
        this.avg = this.total / 3;
        this.result = "";
        this.grade = '';

        if(this.avg >= 35) {
            this.result = "PASS";
            student.pcount++}
        else {
            this.result = "FAIL"
            student.fcount++}

        if(this.avg >= 90) { this.grade = 'A+'}
        else if(this.avg >= 80) { this.grade = 'A'}
        else if(this.avg >= 70) { this.grade = 'B+'}
        else if(this.avg >= 60) { this.grade = 'B'}
        else if(this.avg >= 50) { this.grade = 'C+'}
        else if(this.avg >= 40) { this.grade = 'C'}
        else this.grade = 'D'
    }

    displayStu()
    {
        console.log(`STUDENT ID : ${this.id}`);
        console.log(`STUDENT NAME : ${this.name}`);
        console.log(`STUDENT MARK 1 : ${this.m1}`);
        console.log(`STUDENT MARK 2 : ${this.m2}`);
        console.log(`STUDENT MARK 3 : ${this.m3}`);
        console.log(`STUDENT TOTAL : ${this.total}`);
        console.log(`STUDENT AVERAGE : ${this.avg.toFixed(0)}`);
        console.log(`STUDENT GRADE : ${this.grade}`);
        console.log(`STUDENT RESULT : ${this.result}`);
    }
}
const s1 = new student(16,"Chinese",90,76,70);
s1.calculate();
s1.displayStu();
console.log(student.pcount);

const s2 = new student(31,"MIDHUN",9,18,5);
s2.calculate();
s2.displayStu();
console.log("PASSED COUNT : ",student.pcount);
console.log("FAILED COUNT : ",student.fcount);