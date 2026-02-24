function fun(name){
    this.name = name;
}

function A() {}

console.log(A.__proto__); // it give function prototype value , which is build in , array have also different


let func = new fun('bvihs');

console.log(fun.prototype);

let obj = {};
console.log(obj.__proto__);

/*Add toString to the dictionary
importance: 5
There’s an object dictionary, created as Object.create(null), to store any key/value pairs.

Add method dictionary.toString() into it, that should return a comma-delimited list of keys. Your toString should not show up in for..in over the object. 
*/
let dictionary = Object.create(null, {
    toString: {
        value() {
            return Object.keys(this).join();
        }
    }
});
// add some data
dictionary.apple = "Apple";
dictionary.__proto__ = "test"; // __proto__ is a regular property key here

// only apple and __proto__ are in the loop
for(let key in dictionary) {
  console.log(key); // "apple", then "__proto__"
}

// your toString in action
console.log(dictionary); // "apple,__proto__"


/* The difference between calls
importance: 5
Let’s create a new rabbit object:
 */

function Rabbit(name) {
  this.name = name;
}
Rabbit.prototype.sayHi = function() {
  console.log(this.name);
};

let rabbit = new Rabbit("Rabbit");

rabbit.sayHi(); // rabbit
Rabbit.prototype.sayHi(); // undefine
Object.getPrototypeOf(rabbit).sayHi(); // Object => rabit.__proto__ => sayHi => this.name = undefine
rabbit.__proto__.sayHi(); // rabbit => rabit.proto => Rabbit.prototype => call sayHi => this.name => undefine;



//-----------------------------------
class Clock{
    constructor({template}){
      this.template = template;
    }

    render(){
      let date = new Date();
      let hours = date.getHours();
      if (hours < 10) hours = '0' + hours;

      let mins = date.getMinutes();
      if (mins < 10) mins = '0' + mins;
      
      let secs = date.getSeconds();
      if (secs < 10) secs = '0' + secs;

      let output = this.template
        .replace('h', hours)
        .replace('m', mins)
        .replace('s', secs);

      console.log(output);
    }

    stop(){
      clearInterval(this.timer);
    }
    start(){
      this.render();
      this.timer = setInterval(() => this.render(), 1000)
    }
  }
  
  let clock = new Clock({template: 'h:m:s'});
//   clock.start();


// /////////////////////////////////

class Animal {

  constructor(name) {
    this.name = name;
  }

}

class Rabbit1 extends Animal {
  constructor(name) {
    super();
    this.name = name;
    this.created = Date.now();
  }
}

let rabbit1 = new Rabbit1("White Rabbit"); // Error: this is not defined
console.log(rabbit1.name);



//-------------------------

