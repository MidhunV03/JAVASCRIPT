const a = [1,2,5,3,4,7,8]

console.log("The Length of the array is",a.length);

console.log("Using toString() : ",a.toString())

console.log("Using Join() with * as a seperator : ",a.join(" * "));

console.log("Using pop method and showing which value we removed : ",a.pop())    

console.log("The array after pop : ",a);

console.log("Using push method and adding a element");
a.push(9);
console.log("The array after push: ",a);

console.log("Using Swift and removing first element showing which value we removed : ",a.shift());
console.log("The array after swift: ",a);
console.log("Using unswift to add a value in first element ",a.unshift(2));
console.log("The array after unswift: ",a);

console.log("Using isArray function : ",Array.isArray(a));

const b = [10,11,12,14,15];

console.log("Concat the Arrays : ",a.concat(b));

const c = [[1,5],[2,3,4],[23,12,43]];

console.log("Uisng flat() : ",c.flat());

console.log("Slice Method :",b.slice(0,3));

console.log("Splice Method : ",b.splice(0,2));
console.log("Array b after spliced : ", b);

console.log("Sort function : ",a.sort())

console.log("Reverse function : ",a.reverse());

console.log("Index of Function :",b.indexOf(14)); // because of spliced it gives output as 1

console.log("At Function : ",b.at(2)); // because of spliced it gives output as 15
