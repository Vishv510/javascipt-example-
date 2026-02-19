/* Object.keys, values, entries

Object.keys() => give all keys in new iterable array
Object.values() => give all value in new iterable array
Object.entries() => give an array of [key, value] pairs;

map also have .keys() , .value() , .entries() method

in object if we want to use .filter, .map array like method that time
we have to use 
Object.fromEntries( 
    Object.entries(key).map([key, value] => [key, value * 2 (process any thing we want)]);
) 

*/

// task
/* 
Sum the properties
importance: 5
There is a salaries object with arbitrary number of salaries.

Write the function sumSalaries(salaries) that returns the sum of all salaries using Object.values and the for..of loop.

If salaries is empty, then the result must be 0.

*/

let salaries = {
  "John": 100,
  "Pete": 300,
  "Mary": 250
};

function sunSalaries(salaries) {
    let ans = 0;
    for(let sal of Object.values(salaries)){
        ans += sal;
    }
    return ans;
}

console.log(sunSalaries(salaries))

/* 
Count properties
importance: 5
Write a function count(obj) that returns the number of properties in the object:

let user = {
  name: 'John',
  age: 30
};

alert( count(user) ); // 2
Try to make the code as short as possible.

P.S. Ignore symbolic properties, count only “regular” ones.
*/

let user = {
  name: 'John',
  age: 30
};

function count(obj){
   
    return Object.keys(obj).length;
}

console.log(count(user));