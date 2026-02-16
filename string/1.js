/*
Uppercase the first character
importance: 5
Write a function ucFirst(str) that returns the string str with the uppercased first character, for instance:

ucFirst("john") == "John";
*/

function ucFirst(str){
    
    str[0] = str[0].toUpperCase();
    console.log(str);
    return str;
}

let inp = "john";
let op = ucFirst(inp);
console.log(op);