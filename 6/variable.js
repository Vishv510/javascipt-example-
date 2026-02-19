/* 
Filter through function
importance: 5
We have a built-in method arr.filter(f) for arrays. It filters all elements through the function f. If it returns true, then that element is returned in the resulting array.

Make a set of “ready to use” filters:

inBetween(a, b) – between a and b or equal to them (inclusively).
inArray([...]) – in the given array.
The usage must be like this:

arr.filter(inBetween(3,6)) – selects only values between 3 and 6.
arr.filter(inArray([1,2,3])) – selects only elements matching with one of the members of [1,2,3].
For instance:
*/

function inBetween(min, max){
    return function(x) {
        if(x>= min && x <= max){
            return true;
        }
    };
}

function inArray(arg) {
    return function(x){
        return arg.includes(x);
    }
}

/* .. your code for inBetween and inArray */
let arr = [1, 2, 3, 4, 5, 6, 7];
console.log( arr.filter(inBetween(3, 6)) ); // 3,4,5,6
console.log( arr.filter(inArray([1, 2, 10])) ); // 1,2


//
// Sort by field
// importance: 5
// We’ve got an array of objects to sort:

//
// The usual way to do that would be:

// // by name (Ann, John, Pete)
// users.sort((a, b) => a.name > b.name ? 1 : -1);

// // by age (Pete, Ann, John)
// users.sort((a, b) => a.age > b.age ? 1 : -1);
// Can we make it even less verbose, like this?

// users.sort(byField('name'));
// users.sort(byField('age'));
// So, instead of writing a function, just put byField(fieldName).

// Write the function byField that can be used for that.

let users = [
  { name: "John", age: 20, surname: "Johnson" },
  { name: "Pete", age: 18, surname: "Peterson" },
  { name: "Ann", age: 19, surname: "Hathaway" }
];

console.log(users);
users.sort(byField('name'));
console.log(users);
users.sort(byField('age'));
console.log(users);

function byField(str){
    return function(a,b){
        return str[a] > str[b] ? 1 : -1;
    }
}


function call(){
  var test = 5;
}
console.log(test);

if (true) {
  var test = true; // use "let"
}

console.log(test); //




/* 
Set and decrease for counter
importance: 5
Modify the code of makeCounter() so that the counter can also decrease and set the number:

counter() should return the next number (as before).
counter.set(value) should set the counter to value.
counter.decrease() should decrease the counter by 1.
See the sandbox code for the complete usage example.

P.S. You can use either a closure or the function property to keep the current count. Or write both variants.

Open a sandbox with tests.
*/

function makeCounter(){
    // counter= () => {
    //     console.log(this.val); 
    //     return this;
    // }

    // set= (value) => {
    //     this.val = value
    //     return this;
    // }

    // decrease = () => {
    //     this.val = this.val - 1;
    //     return this;
    // }
    // return this;
    let count = 0;

    function counter() {
        return count++;
    }

    counter.set = (value )=>{ return count = value};

    counter.decrease = () => count--;

    return counter
}

console.log(makeCounter().set(5));


/* 
Sum with an arbitrary amount of brackets
importance: 2
Write function sum that would work like this:

sum(1)(2) == 3; // 1 + 2
sum(1)(2)(3) == 6; // 1 + 2 + 3
sum(5)(-1)(2) == 6
sum(6)(-1)(-2)(-3) == 0
sum(0)(1)(2)(3)(4)(5) == 15
P.S. Hint: you may need to setup custom object to primitive conversion for your function.

*/

function sum(a){
    let ans = a;
    function f(b){
        ans += b;
        return f;
    }

    f.toString = function () {
        return ans;
    }
    return f;
}

console.log(sum(1)(2).toString());
console.log(sum(1)(2)(3).toString());
console.log(sum(-1)(5)(2).toString());



/* Output every second
importance: 5
Write a function printNumbers(from, to) that outputs a number every second, starting from from and ending with to.

Make two variants of the solution.

Using setInterval.
Using nested setTimeout.
*/

function printNumber(from , to){
    // for(let i = from; i<=to ; i++){
    //     // setTimeout(() => {console.log(i)}, 1000);
    // }

    const tm = setInterval(()=> {
        if(from >= to) clearInterval(tm);
        console.log(from++);
    }, 1000);
}

printNumber(2,8);