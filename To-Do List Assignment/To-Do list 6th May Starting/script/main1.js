const fst_name = $('#fst_name');
const lst_name = $('#lst_name');
const password = $('#password');
const cfn_password = $('#cfn_password');
const btn = $('.button')
const clr_btn =$('clr_btn');

function name_validate()
{
    const fst_name_pattern = /^[a-zA-Z]{3,}$/

    if(!fst_name_pattern.test(fst_name.val()))
    {
        $('#name_error').text('Name is Invalid');
    }
    else
    {
        $('#name_error').text('Name is Valid');
    }
}

function lst_name_validate()
{
    const lst_name_pattern = /^[a-zA-Z]{1,}$/

    if(!lst_name_pattern.test(lst_name.val()))
    {
        $('#lst_error').text('Last Name is Invalid');
    }
    else
    {
        $('#lst_error').text('Last Name is Valid');
    }
}


fst_name.on('keyup',name_validate);
lst_name.on('keyup',lst_name_validate);