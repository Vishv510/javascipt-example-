// decorator : it is function behavior that wraps another function and add extra behavior without changing the original function // same as higher order function
/* example:
function slow(x) {
  return x * 2;
}
function loggingDecorator(func) {
  return function(x) {
    console.log("Called with", x);
    return func(x);
  };
}
const slowWithLog = loggingDecorator(slow);
slowWithLog(5);
// Called with 5
// 10
*/
// forwarding: passing all received arguments to another function 
/* example:
function wrapper(...args) {
  return func(...args); // forwarding
} 
*/

//call : calls a functions with a specific this value and arguments individually. : func.call(thisArg, arg1, arg2, ...);
/* example: 
function greet() {
  console.log(this.name);
}

const user = { name: "Vish" };

greet.call(user); // Vish
*/

// apply() : same as call (), but arguments passed as array : func.apply(thisArg, [argsArray]);
/* example:
function sum(a, b) {
  return a + b;
}

sum.apply(null, [2, 3]); // 5

*/



let worker = {
  someMethod() {
    return 1;
  },

  slow(x) {
    console.log("Called with " + x);
    return x * this.someMethod(); // (*)
  }
};

function cachingDecorator(func) {
  let cache = new Map();
  return function(x) {
    if (cache.has(x)) {
      return cache.get(x);
    }
    let result = func.call(this, x); // "this" is passed correctly now
    cache.set(x, result);
    return result;
  };
}

worker.slow = cachingDecorator(worker.slow); // now make it caching

console.log( worker.slow(2) ); // works
console.log( worker.slow(2) ); // works, doesn't call the original (cached)

// Spy decorator
// importance: 5
// Create a decorator spy(func) that should return a wrapper that saves all calls to function in its calls property.

// Every call is saved as an array of arguments.

// For instance:

// function work(a, b) {
//   alert( a + b ); // work is an arbitrary function or method
// }

// work = spy(work);

// work(1, 2); // 3
// work(4, 5); // 9

// for (let args of work.calls) {
//   alert( 'call:' + args.join() ); // "call:1,2", "call:4,5"
// }
// P.S. That decorator is sometimes useful for unit-testing. Its advanced form is sinon.spy in Sinon.JS library

function work(a, b){
    console.log(a + b);
}

function spy(func) {
  wrapper.calls = [];
  function wrapper(...args) {
      wrapper.calls.push(args);
      return func.apply(this, args);
  }
  return wrapper;
}

work = spy(work);

work(1, 2); // 3
work(4, 5); // 9

for (let args of work.calls) {
  console.log( 'call:' + args.join() ); // "call:1,2", "call:4,5"
}


/* '

Create a decorator delay(f, ms) that delays each call of f by ms milliseconds.
*/ 
function f(x) {
  console.log(x);
}

function delay(f, ms) {
  return function(txt){
    setTimeout(() => {
      f(txt);
    }, ms);
  }
}

// create wrappers
let f1000 = delay(f, 1000);
let f1500 = delay(f, 1500);

// to run uncomment two line
// f1000("test"); // shows "test" after 1000ms
// f1500("vishv"); // shows "test" after 1500ms










// task bind;
/*Bound function as a method
importance: 5 */
function f(arg) { // same as decorator function , call function where func.bind(thisArg, arg1), function initailize=> func(arg1) {} // thisArg automatically get by "this" keyword
  // console.log( this ); // null
  console.log(arg);
}

let user = {
  g: f.bind(null, 12)
};

user.g();


//Function property after bind
/*There’s a value in the property of a function. Will it change after bind? Why, or why not? */

function sayHi() {
  console.log( this.name );
}
sayHi.test = 5;

let bound = sayHi.apply({ // 
  name: "vi"
});
// console.log( bound.test ); // what will be the output? why?:- undefine -> bcz .apply give calling function lexical clouser to decalration function, line declaration function use all parameter of calling function


/*
Partial application for login
importance: 5
The task is a little more complex variant of Fix a function that loses "this".

The user object was modified. Now instead of two functions loginOk/loginFail, it has a single function user.login(true/false).

What should we pass askPassword in the code below, so that it calls user.login(true) as ok and user.login(false) as fail?
*/
function askPassword(ok, fail) {
  let password =  "rotar";// prompt("Password?", '');
  if (password == "rockstar") ok();
  else fail();
}

let user2 = {
  name: 'John',

  login(result) {
    console.log( this.name + (result ? ' logged in' : ' failed to log in') );
  }
};

// askPassword(() => user2.login(true), () =>user2.login(false)); // ?

// call , bind, apply all three are same 
// call ,apply only difference is only in parameter
// call, apply run a function imediatly

// (call, apply )vs bind => bind run not immediatly  