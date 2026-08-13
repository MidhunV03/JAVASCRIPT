function printStudent() {
    console.log(`Name of the Student is ${student.name}`);
    console.log(`Age of the Student is ${student.age}`);
    console.log(`Total Mark of the Student is ${student.total}`);
    console.log(`Result of the Student is ${student.result}`);
    console.log(`Grade of the Student is ${student.Grade}`);
}

const student ={
    name : "Chinese",
    age : "20",
    total : 457,
    result : "Pass",
    Grade : "A"
}

printStudent(student)

