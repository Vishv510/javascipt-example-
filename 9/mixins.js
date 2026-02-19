/* 
    in js, class cna extend only one class

    problem: but sometime we want multiple behavioers

    that time weuse mixin concept in js

    relationship:
    Inheritance = "is-a" 
    mixin=  "can-do"

*/

//example:
let sayHiMixin = {
  sayHi() {
    console.log("Hello " + this.name);
  }
};

class User {
  constructor(name) {
    this.name = name;
  }
}2

// copy mixin methods into User
Object.assign(User.prototype, sayHiMixin); // we want as many as we want

new User("Vish").sayHi(); // Hello Vish