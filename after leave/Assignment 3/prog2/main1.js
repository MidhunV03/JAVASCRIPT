const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const inputDOB = document.getElementById("inputDateofBirth");
const Gender = document.getElementById("gender");
const form = document.getElementById("form");
const submitDetails = document.getElementById("submitDetails")



form.addEventListener('submit',(e)=>{

    e.preventDefault();

    if(firstName.value == "" || lastName.value == "" || inputDOB.value == "")
    {
        showError("FILL ALL THE DETAILS");
        return false;
    }

    const dateFormat = /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/(19|20)\d{2}$/;
    const formatTest = dateFormat.test(inputDOB.value);

    if(!formatTest)
    {
        showError("INVALID DOB FORMAT");
        return false;
    }

    let today = new Date();
    let DOB = new Date(inputDOB.value);

    let age = today.getFullYear() - DOB.getFullYear();
    
    let egibleVote = true;
    if(age > 18)
    {
        checkAge(egibleVote,`${firstName.value} is able to vote`);
    }
    else
    {
        egibleVote = false;
        checkAge(egibleVote,`${firstName.value} wait to reach 18 years old`);
    }

})

function checkAge(vote,message)
{   
    const h3El1 = document.createElement('h3');
    if(vote)
    {
        h3El1.textContent = message;
        h3El1.style.color = "green";
        document.body.appendChild(h3El1);
    }
    else
    {
        h3El1.textContent = message;
        h3El1.style.color = "red";
        document.body.appendChild(h3El1);
    }
}
function showError(message)
{
    const h3El = document.createElement('h3');
    h3El.textContent = message;
    h3El.style.color = "red";
    document.body.appendChild(h3El);
}