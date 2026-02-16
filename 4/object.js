
/* 
Write the code, one line for each action:

Create an empty object user.
Add the property name with the value John.
Add the property surname with the value Smith.
Change the value of the name to Pete.
Remove the property name from the object.
*/

let user = {};
user.name = "John";
user.surname = "Smith";

// console.log(user);

user.name = "Pete";
// console.log(user);

delete user.name;
// console.log(user);


/* 
Write the function isEmpty(obj) which returns true if the object has no properties, false otherwise.
Should work like that:
*/

function isEmpty(obj){
    for(let key in obj){
        return false;
    }
    return true;
}

// console.log(isEmpty({data:"qwe"}));

/*
    Sum object properties
importance: 5
We have an object storing salaries of our team:

let salaries = {
  John: 100,
  Ann: 160,
  Pete: 130
}
Write the code to sum all salaries and store in the variable sum. Should be 390 in the example above.

If salaries is empty, then the result must be 0.
*/

let salaries = {
  John: 100,
  Ann: 160,
  Pete: 130
}
let sum = 0;

for(let key in salaries) {
    sum += salaries[key];
}

// console.log(sum);



// --------------------------------------------------
// object - copy

let users = {
  name: "John",
  sizes: {
    height: 182,
    width: 50
  }
};

let clone = structuredClone(users);
// let clone = users;
if( users === clone){
    console.log("both are same")
}else{
    console.log("both are not same")
}

// @function structuredClone is use for complate deep cloning of object ,other method are travel object and its value copy to other new object; and ohter Object method is use => Object.assign(obj) that copy only 0 level part but nested part are copy by reference


// ---------------------------------
/*
Create a calculator
importance: 5
Create an object calculator with three methods:

read() prompts for two values and saves them as object properties with names a and b respectively.
sum() returns the sum of saved values.
mul() multiplies saved values and returns the result.
*/

let calculator = {
    read: (num1, num2)=> {
        this.a = num1;
        this.b = num2;
    },

    sum: () => {
        return this.a + this.b;
    },

    mul: () => {
        return this.a * this.b;
    }
}

calculator.read(5,6);
console.log(calculator.mul());
console.log(calculator.sum());

/*
    Chaining
importance: 2
There’s a ladder object that allows you to go up and down:

let ladder = {
  step: 0,
  up() {
    this.step++;
  },
  down() {
    this.step--;
  },
  showStep: function() { // shows the current step
    alert( this.step );
  }
};
Now, if we need to make several calls in sequence, we can do it like this:

ladder.up();
ladder.up();
ladder.down();
ladder.showStep(); // 1
ladder.down();
ladder.showStep(); // 0
Modify the code of up, down, and showStep to make the calls chainable, like this:

ladder.up().up().down().showStep().down().showStep(); // shows 1 then 0
*/

let ladder = {
  step: 0,
  up() {
    this.step++;
    return this;
  },

  down() {
    this.step--;
    return this;
  },
  showStep: function() { // shows the current step
    console.log(this.step);
    return this;
  }
};

// console.log(ladder.up()); // return undefine but for chaning, required refernce if that object;

// console.log(ladder.up().up().down().showStep().down().showStep());

// --------------
// build object and assign a value using constucture;

let retrunSameOp = () => {
    return {};
};

function A() { 
    return retrunSameOp;
}
function B() { 
    return retrunSameOp;
}

let a = new A();
let b = new B();

console.log( a == b ); // tru

// Create new Accumulator
// importance: 5
// Create a constructor function Accumulator(startingValue).

// Object that it creates should:

// Store the “current value” in the property value. The starting value is set to the argument of the constructor startingValue.
// The read() method should use prompt to read a new number and add it to value.
// In other words, the value property is the sum of all user-entered values with the initial value startingValue.

// Here’s the demo of the code:

function Accumulator(num1) {

    this.value = num1;

    this.read = function(){
        let addVal = 3;
        this.value += addVal;
    }
}

let accumulator = new Accumulator(1); // initial value 1

accumulator.read(); // adds the user-entered value
accumulator.read(); // adds the user-entered value

console.log(accumulator.value);

let str = "Hello";

str.test = 5;

console.log(str.test);
