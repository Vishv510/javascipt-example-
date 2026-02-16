/**
 * 3 way to write string : "", '' , ``
 * single and double quote can't add new line in string by write text into new line , but backticks can do this
 * example : ` hello
        * , good`
    same output come


    ----------------
    .lenght : it is numeric property not a function

    ---------------
    accessing character:
        str[ind] 
        str.at(ind)
    differece: (-)minus value in str[ind] give error but in str.at(ind) string at length to 0(taking index from reverse);
    

    -------------
    .toUpperCase() => conver string charater into upperCase
    .toLowerCase() => convert string charater into lowerCase

    ------------

    searching for substring:
    .indexOf(subStr, stPOs) => it look substr with stPos in input String to the end of the String , if match that return Index else return -1

    .include(substr, stPos) => it is function that return true(iF subste present) or false(if substr not present);

    .startWith(Substr) => it is boolean function that return true if only substr present at start(index 0);
    .endWith(substr) => same as startWith but difference is check at last if match after that return true

    ----------------------

    getting substring:
    .slice(start, end) : return a new string that is part of string form start to end position
     in slice start > end that time this return empty string;

    .substring(start, end): this is same as slice but differenct when strat > end that time automatically swap value;
        example +> input = "stringify" => input.substirng(2, 6) (output: "ring") , input.substring(6, 2) => (output : "ring") 


    .substr(start, end) => it is same is slice , but differece is when start indexing is -(minus) that string start at last with -1 index

    ----------------------
    charater to decimal:
    .codePointAt(index);

/*



Uppercase the first character
importance: 5
Write a function ucFirst(str) that returns the string str with the uppercased first character, for instance:

ucFirst("john") == "John";
*/

function ucFirst(str){
    
    let ans = str[0].toUpperCase();
    ans += str.slice(1);
    return str;
}

let inp = "john";
let op = ucFirst(inp);
console.log(op);


// --------------------
/* 
Truncate the text
importance: 5
Create a function truncate(str, maxlength) that checks the length of the str and, if it exceeds maxlength – replaces the end of str with the ellipsis character "…", to make its length equal to maxlength.

The result of the function should be the truncated (if needed) string.
*/

let input = "What I'd like to tell on this topic is:"
let maxlength = 20;

function truncate(str, maxlength){
    let add = "..."
    if(str.length < maxlength){
        return str;
    }

    let ans = str.slice(0, maxlength) + add;
    return ans
}
let otp = truncate(input, maxlength);
console.log(otp);