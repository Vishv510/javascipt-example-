/*  Proxy
It is a wrapper around an object when then object are access that go through procy object. it work like validation/middleware.
it have method like : get(to read data), set(to update a data), deleteProxy(delete proxy), has, ownkeys(iterate to object), apply(function call)
*/

/*  Reflect
in proxy ,when we describe default method that time error have occures , to solve this perfectly that time we can use reflect

reflect is safe way to forward oprations to target
it have many default method ti use directly
*/


/* Error on reading non-existent property
Usually, an attempt to read a non-existent property returns undefined.

Create a proxy that throws an error for an attempt to read of a non-existent property instead.

That can help to detect programming mistakes early.

Write a function wrap(target) that takes an object target and return a proxy that adds this functionality aspect.

That’s how it should work:
*/

let user = {
  name: "John"
};

function wrap(target) {
    return new Proxy(target, {
        /* your code */
        get(target, prop){
            // console.log(target[prop]);
            if(typeof target[prop] === "undefined"){
                throw new ReferenceError(`ReferenceError: Property doesn't exist: ${prop}`);
            }
            return target[prop];
        }  
    });
}
user = wrap(user);

console.log(user.name); // John
// console.log(user.age); // ReferenceError: Property doesn't exist: "age"

/* Accessing array[-1]
In some programming languages, we can access array elements using negative indexes, counted from the end.

Like this:

let array = [1, 2, 3];

array[-1]; // 3, the last element
array[-2]; // 2, one step from the end
array[-3]; // 1, two steps from the end
In other words, array[-N] is the same as array[array.length - N].

Create a proxy to implement that behavior.

That’s how it should work:
// Other array functionality should be kept "as is"*/



let array = [1, 2, 3];

array = new Proxy(array, {
  /* your code */
    get(array, ind){
        let index = Number(ind);
        if(Number.isNaN(index)){
            throw new Error("Accessing element index is not a numeber");
        }

        if(index < 0){
            index = array.length + index;
        }

        if(index < 0 || index >= array.length) {
            throw new ReferenceError("Out of bound index access");
        }

        return array[index];
    }
});

console.log( array[-1] ); // 3
console.log( array[-2] ); // 2