/* Map
map is collection pair which store key : value pair 
it is Object 


new Map() - crete the Map
map.set(key, value) - insert vlaue
map.get(ket) - return get a value of index key
map.has(key) - check this key have a value or not it is boolean function
map.delete(key) - delete key -value pair in map
map.clear() - delete all map
map.size = return a number of size map



map.keys() => return an iterable for keys
map.value() => return an iterable for values,

*/


/* Set

set is type of collection , where eaxh value may occur only once;

new Set(), new Set([array]) => convert array into set;
set.add(value) => add value to the set;
set.delete(value) => remove value from the set
set.has(value) => it is boolean func to find that value is in set or not
set.clear()  => remove all set
set.size => give size of set 

*/


// task: 
/* 
Filter unique array members
importance: 5
Let arr be an array.

Create a function unique(arr) that should return an array with unique items of arr.
*/

function unique(arr) {
    let ans = new Set(arr);
    return Array.from(ans);
}

let values = ["Hare", "Krishna", "Hare", "Krishna",
  "Krishna", "Krishna", "Hare", "Hare", ":-O"
];

console.log(unique(values));

/* 
Filter anagrams
importance: 4
Anagrams are words that have the same number of same letters, but in different order.

*/

let arr = ["nap", "teachers", "cheaters", "PAN", "ear", "era", "hectares"];

function aclean(arr) {
    let map = new Map();
    let ans = []
    for(let ele of arr){
        let sorted = ele.toLowerCase().split('').sort().join('');
        if(!map.has(sorted)){
            ans.push(ele);
            map.set(sorted, ele);
        }
    }   
    return ans;
}

console.log(aclean(arr));

/* Iterable keys
importance: 5
We’d like to get an array of map.keys() in a variable and then apply array-specific methods to it, e.g. .push.

But that doesn’t work:
*/

let map = new Map();

map.set("name", "John"); 
// map.keys() => it give iterable object so we can't addd value

let keys = Array.from(map.keys());
// Error: keys.push is not a function
keys.push("more");

console.log(keys);