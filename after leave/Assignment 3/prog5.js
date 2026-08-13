let str = "WAKE eat CODE sleep";
let result = "";

for(let i = 0;i<str.length;i++)
{
    let char = str.charCodeAt(i)

    if(char>=65 && char<= 90)
    {
        char = char + 32;
        result += String.fromCharCode(char) ;
    }
    else if(char>=97 && char<=122)
    {
        char = char - 32;
        result += String.fromCharCode(char) ;
    }
    else
    {
        result += str[i];
    }

}

console.log("the Changes word is :" + result);


