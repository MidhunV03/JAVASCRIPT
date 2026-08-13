const sumall = (...nums) => {
    let sum = 0;

    for(let i=0;i<nums.length;i++)
    {
        sum += nums[i];
    }
    return sum;
};


const res = sumall(10,20,30,40,50,60,70);

console.log(`Sum of all numbers is ${res}`)