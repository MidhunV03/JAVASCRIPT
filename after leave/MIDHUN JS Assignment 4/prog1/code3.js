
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

let p1 =  person("Chinese","Female","2005-09-13");
let p2 = person("Midhun","Male","2005-09-03");
let p3 = person("Arthur","Male","1979-03-28");