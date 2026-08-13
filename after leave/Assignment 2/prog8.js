function naturalsum(n)
{

    if(n == 1)
    {
        return 1;
    }
    else
    {
        return n + naturalsum(n-1);
    }
}

const res = naturalsum(10);

console.log(res);