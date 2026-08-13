const isprime = num =>{
    
    if (num <= 1)
    {
        return false;
    }
    else if (num == 2)
    {
        return true;
    }
    else if(num > 2)
    {
        for(let i = 2;i<num;i++)
        {
            if(num % i == 0)
            {
                return false;
            }
            else
            {
                return true;
            }
        }
    }

}
const res = isprime(51);

if(res)
{
    console.log("It is a Prime number");
}
else
{
    console.log("It is not a Prime number");
}