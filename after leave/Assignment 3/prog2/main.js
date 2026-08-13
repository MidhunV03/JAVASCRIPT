const form = document.getElementById("form");
const userName = document.getElementById("userName");
const passWord = document.getElementById("passWord");
const cfnpassWord = document.getElementById("cfnpassWord");

form.addEventListener('submit',(e)=>{

    e.preventDefault();
    
    if(userName.value == "" || passWord.value == "" || cfnpassWord.value == "")
    {
        showError("FILL THE DETAILS")
        return false;
    }

    const userNameTest = /^[a-zA-z ]+$/;

    if(!userNameTest.test(userName.value))
    {
        showError("USERNAME INVALID")
        return false;
    }

    const passWordTest = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,15}$/ ;

    if(!passWordTest.test(passWord.value))
    {
        showError("PASSWORD INVALID");
        return false;
    }

    if(passWord.value != cfnpassWord.value)
    {        
        showError( "PASSWORD AND CONFORM PASSWORD IS NOT MATCHED");
        return false;
    }

    alert("Login Successful");
    window.location.href = "index1.html";
});

function showError(message)
{
    const h3 = document.createElement('h3');
    h3.textContent = message;
    h3.style.color = "red";
    document.body.appendChild(h3);
}
