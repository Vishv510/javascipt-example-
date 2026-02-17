/*
array and object both type of is Object;

key differece is: 
under the hood one attribute value : 
arrayLike.__proto__ !== Array.prototype


and in object  = Object.prototype value is this


array object have also length that give array length : that access by: arr.length
*/

/*  built iterable method by own:


in array (we make object in range min : Integer , max: integer ) and string : "hello"

in this both if we describe function/method like this: 

arrayName[Symbol.iterator] = function(){
    return {
        current: this.from, // point to current index
        last: this.to, // point to last index

        next(){
            if(this.current <= this.last){  // this true if pointer is not in last position
                return { done: fasle , value: this.current++} 
            } else {
                return {done : true} // this tell for loop that array in ended    
            }
        }
    }
}

for(let element of arrayName){}

// string

string vari = "afa";
for(let char of str) {} // string has default method that iterate


 note: array like object are not iterate automatically we have to define
example:
let arrayLike = { // has indexes and length => array-like
  0: "Hello",
  1: "World",
  length: 2
};

this look like array but internally : __protype__ is Obejct so we cant use also push and pop
so we cann't interate automatically we have to define Name.[symbole.iterable()] = ( ) =>{}
*/

/* Array.form:
convert array like object into array and convet into array

let arrayLike = { // has indexes and length => array-like
  0: "Hello",
  1: "World",
  length: 2
};
 


let arr = Array.from(arrayLike); // (*)
alert(arr.pop()); // World (method works)
*/


//  example: make a number iteratble

var  number = 12345;

// numebr is not iterable by this function [symbol.iterator] : to  do this we have access Numeber.Prototype[symbole.iterate];
Number.prototype[Symbol.iterator] = function () {
    let current = this
    return {
        next: () => {
            if (current) {
                let value = current % 10;
                current = parseInt(current / 10);
                return { done: false, value} 
            } else {
                return { done: true};
            }
        }
    }
}

for(let i of number){
    console.log( i  + " ");
}