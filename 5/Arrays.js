/*
Array is collections of value;
under the hood this is special kind of object;

push : add element to the end;
pop : remove element from last

shift: get an elemet from beginning (remove 1st element , now 2nd become first);
unshift: add element to the start;


to travese array:
for(i=0; i<arr.length; i++) arr[i];
for(let ele of arr) ele                      // ele is actual value (Arr[i])
for(let key in arr) arr[key];

array initial:
arr = [1, 4,5];
arr = new Array(1, 4,6);

method:
String(array) : convert array into string example : [1,2,5] => String(arr) => '1,2,5'


condition: 
[] => will be number  0 in comparing moment
 example: [] == 0 => true,
 [] == [] false;
  '0' == [] false;
*/

// -----------------------------------------
//1
let fruits = ["Apples", "Pear", "Orange"];

// push a new value into the "copy"
let shoppingCart = fruits;
shoppingCart.push("Banana"); // copy is done call by referece

// what's in fruits?
console.log( fruits.length );

// 2
/* Let’s try 5 array operations.

Create an array styles with items “Jazz” and “Blues”.
Append “Rock-n-Roll” to the end.
Replace the value in the middle with “Classics”. Your code for finding the middle value should work for any arrays with odd length.
Strip off the first value of the array and show it.
Prepend Rap and Reggae to the array.*/
styles = [ "jazz" , "blues"];
console.log(styles);
styles.push("Rock-n-Roll");
console.log(styles);
let mid = Math.floor(styles.length /2);
styles[mid] = "Classics";
console.log(styles);
styles.shift();
console.log(styles);

styles.unshift("Rap");
styles.unshift("Reggae");
console.log(styles);




/* 
method for insert, remove and replace in beteen:

arr.splice(start, end):  give array without this slice elent;
arr.splice(start, end, ele1, ele2,...) : give array with remove slice start to end  element and replce wiht this ele1, ele2 ; and this size input.lenght - (Start - end) + [ele1, ele2, ...].length;
    if(start > end) nothing happing in array but push to at last if 3rd parameter has
    if( start < 0) that time start from array last index


.slice(start, end);
it return new array with take element arr[start] to arr[end - 1];
    if start < 0 that time this take indect referce from end of array and copy to last index

.concat(arr1, arr2): adding element to other element;


searching method:
.indexOf(item, from) => same as sstring indexof => search item in array from stPos if search successfully that time retunr index else  -1 ,  from are not neccessary ,if don;t write that default value is 0
.includes(item, from) => from are not neccessary ,if don;t write that default value is 0, it is boolean function, if find item in array return true else false  

.find(item) // it is boolean function
.findIndex(item); // it retuen ideax if item present in array else -1
.findlastIndex(item); // it start searching from last

.filter => return new array which array element that satisfy

// trasform array ;to change value 

.map() => return same lenght arr this modificaiton
.sort() => sort elemt with increase order
.reverse() => reverse a array

.split('symbol / charter') => use for converting string into array 
.join('symbol / charter') => use for converting array into string and join with given symbol/charter

.reduce((result, item) => {}) => process array elemt and return one output


check is Array:
arr.isArray() => if arr is array that time this return true;

*/


// --------------------------------?+
// 1
/*
Translate border-left-width to borderLeftWidth
importance: 5
Write the function camelize(str) that changes dash-separated words like “my-short-string” into camel-cased “myShortString”.

That is: removes all dashes, each word after dash becomes uppercased.
*/

function camelize(str) {
    return str.split('-').map((word, index) => {
       return  index == 0 ? word : word[0].toUpperCase() + word.slice(1);
    }).join('');
}

let input = "background-color";
console.log( input+ "\n" + camelize(input));



