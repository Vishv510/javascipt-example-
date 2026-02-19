/* 
JSON.stringify(): convert a js object into json string
syntex:
JSON.stringigy(obj, replaces, space)

replaces : is like map to travel to object and check value 
space: it give output space and stucture 


JSON.parse() : convert JSON string into js object

toJSON() : it is method inside an object that defines how the object is conveted to JSON .
*/

// task:
/* 
Turn the object into JSON and back
importance: 5
Turn the user into JSON and then read it back into another variable.
*/

let user = {
  name: "John Smith",
  age: 35
};

console.log(JSON.parse(JSON.stringify(user)));