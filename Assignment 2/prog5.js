function findmax(...args) {
    let Largest = args[0];

    for(let i = 0;i<args.length;i++)
    {
        if(args[i] > Largest)
        {
            Largest = args[i];
        }
    }
    return Largest;
}


const res = findmax(23,43,21,12,54,78);

console.log(`Largest is ${res}`)

