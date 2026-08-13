const email = $('#email');
const password = $('#password');
const form = $('#form');
const btn = $('.button');

btn.prop('disabled',true);

function validate()
{
    const email_pattern = /^[a-zA-Z\d]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/;
    const password_pattern = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@#$%&.])[A-Za-z\d@#$%&.]{6,15}$/;

    let email_tested = email_pattern.test(email.val());

    if(!email_tested)
    {
        $('#email_error').text("Not Valid");
    }
    else
    {
        $('#email_error').text("Valid").removeClass('text-danger').addClass('text-success');
    }

    let password_tested = password_pattern.test(password.val());

    if(!password_tested)
    {
        $('#password_error').text("Not Valid");
    }
    else
    {
        $('#password_error').text("Valid");
    }

    console.log(email_tested);
    console.log(password_tested);


    if(email_tested && password_tested)
    {
        btn.prop('disabled',false);
    }

}

email.on('keyup',validate);
password.on('keyup',validate);


$(document).ready(function() {
    $('#reg-lin').on('click', () => {
        window.location.href = 'register.html';
    });
});

