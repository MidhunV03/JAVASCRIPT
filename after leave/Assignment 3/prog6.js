let arr1= [40,10,30];
let arr2 = [20,50,60];

let arr3 = [];

for(let i = 0;i<arr1.length;i++)
{
    arr3[i] = arr1[i];
}
for(let j = 0; j < arr2.length; j++) {
    arr3[arr1.length + j] = arr2[j];
}

console.log(arr3);


for(let k = 0;k<arr3.length;k++)
{
    for(let l = k+1;l<arr3.length;l++)
    {
        if(arr3[k] < arr3[l])
    {
        let temp = arr3[k];
        arr3[k]  = arr3[l];
        arr3[l] = temp;
    }
    else
    {
        continue;
    }
    }
}
console.log(arr3);