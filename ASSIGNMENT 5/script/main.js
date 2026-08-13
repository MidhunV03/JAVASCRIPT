const labEl = document.createElement("label");
labEl.textContent = "EMAIL : ";
document.body.appendChild(labEl)
const inpu1El = document.createElement("input");
inpu1El.type = "email";
inpu1El.id ="emailInput";
inpu1El.style.display = "block"
document.body.appendChild(inpu1El);

const lab1El = document.createElement("label");
lab1El.textContent = "PASSWORD :"; 
document.body.appendChild(lab1El);
const inpu2El = document.createElement("input");
inpu2El.type = "password";
inpu2El.id = "passwordInput";
inpu2El.style.display = "block";
document.body.appendChild(inpu2El);

const hidden = document.createElement('hidden');
hidden.value = "User";

const lab2El = document.createElement("label");
lab2El.textContent = "REMEMBER ME :"; 
document.body.appendChild(lab2El);
const checkbox = document.createElement("input");
checkbox.type = "checkbox"; 
checkbox.checked = true;    
document.body.appendChild(checkbox);

const user = "user";

const subBtn = document.createElement("button");
subBtn.type = "submit";
subBtn.style.display = "block";
subBtn.textContent = "SUBMIT";
subBtn.disabled = true;
document.body.appendChild(subBtn);

const cancelBtn = document.createElement("button");
cancelBtn.type = "submit";
cancelBtn.style.display = "block";
cancelBtn.textContent = "CANCEL";
document.body.appendChild(cancelBtn);

const emailCheckEl = document.createElement('h1');
const passwordCheckEl = document.createElement('h1');

function validate()
{
    const emailTest =  /^[^ \s@]+@[^.\s@]+\.[^.\s]+$/;  
    const passwordTest = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\d])(?=.*[@$%&^*]).{8,15}$/ ;
    
    const email = document.getElementById("emailInput").value;
    const password = document.getElementById("passwordInput").value;

    const emailTesting = emailTest.test(email);
    const passwordTesting =  passwordTest.test(password);
    let valid = true;

    if(!emailTesting)
    {
        emailCheckEl.textContent = "Email Invalid";
        document.body.appendChild(emailCheckEl);
        valid = false;
    }
    else
    {
        emailCheckEl.textContent =" ";
        document.body.appendChild(emailCheckEl);
    }
    if(!passwordTesting)
    {
        passwordCheckEl.textContent = "Password Invalid";
        document.body.appendChild(passwordCheckEl);
         valid = false;
    }
    else
    {
        passwordCheckEl.textContent = " ";
        document.body.appendChild(passwordCheckEl);

    }

    subBtn.disabled = !valid;

    
}

inpu1El.addEventListener('input',validate);
inpu2El.addEventListener('input',validate);

subBtn.addEventListener('click',()=>
{
    localStorage.setItem("email",inpu1El.value);
    localStorage.setItem("UserRole",hidden.value);
    // window.location.href ='details.html';
})
cancelBtn.addEventListener('click', ()=>{
    inpu1El.value = " ";
    inpu2El.value = "";
})