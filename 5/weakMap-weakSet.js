/* difference between Map and WeakMap;

Map => it key value will be anything like string, number, object
weakMap => key value will be only object

map => iteable
weakMap => not iterable becuause it key is object

map => use for general storage
weakMap =>  use for private data access ( like not to travel all private data);

if weakMap key will assign null that time pair value is automatically delete because of garbege collection  

and weakmap have size methos to  find size 

Map
→ data lives as long as Map lives
(to delete a data map.delete is use)

WeakMap
→ data lives as long as key object lives
(if obj will null that time data is delete or we can use weakMap.delete(obj));


use weak map use of cache purpose:
like
one object have relation between value
so in process we need to get quicly access that that time we insert into obj with pair into weakMap

after some time this obj have not use or we assign value null 
that time garbege collection automaticaly erase that in memory

// cache.js file
let cache = new WeakMap();

// calculate and remember the result
function process(obj) {
  if (!cache.has(obj)) {
    let result =  obj; // calculate the result for 

    cache.set(obj, result);
    return result;
  }

  return cache.get(obj);
}

//  main.js file
let obj = {some object };

let result1 = process(obj);
let result2 = process(obj);

// ...later, when the object is not needed any more:
obj = null;

// Can't get cache.size, as it's a WeakMap,
// but it's 0 or soon be 0
// When obj gets garbage collected, cached data will be removed as well
*/



/* WeakSet

Differece between Set and WeakSet

Set => value store anything
WeakSet => value store only Objects

Set => No Garbage collection ( we have to delete by useing set.delete() or clear whole set)
WeakSet => gerbage collection ( if obj value become null that time automatically delete object or using by Weakset.delete());

Use Case
Set =>  store unique value
WeakSet => track object state

*/


// task
/* Store "unread" flags
importance: 5
There’s an array of messages:

let messages = [
  {text: "Hello", from: "John"},
  {text: "How goes?", from: "John"},
  {text: "See you soon", from: "Alice"}
];
Your code can access it, but the messages are managed by someone else’s code. New messages are added, old ones are removed regularly by that code, and you don’t know the exact moments when it happens.

Now, which data structure could you use to store information about whether the message “has been read”? The structure must be well-suited to give the answer “was it read?” for the given message object.

P.S. When a message is removed from messages, it should disappear from your structure as well.

P.P.S. We shouldn’t modify message objects, add our properties to them. As they are managed by someone else’s code, that may lead to bad consequences.
*/

let messages = [
  {text: "Hello", from: "John"},
  {text: "How goes?", from: "John"},
  {text: "See you soon", from: "Alice"}
];

let readMessage = new WeakSet();

readMessage.add(messages[0]);
readMessage.add(messages[1]);


console.log("Read message 0:" + readMessage.has(messages[0]));
console.log("Read message 2:" + readMessage.has(messages[2]));

messages.shift(); // remove first element
setTimeout( () => {
    console.log("Read message 0:" + readMessage.has(messages[0])); // after time garbege collection will automatically delete into set value
}, 10000)



// 