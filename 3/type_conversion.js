let num =1;
let str = " ";
let bool = true;

//  number conversion
console.log("number conversion --------");
console.log(Number(str)); //empty string convert into 0 but any number convert into number and type of is also number , but when use any charater that time is give NaN
console.log(Number(bool)); // false => 0, true => 1
// null => 0, undefined => NaN

// string conversion

console.log("\nstring conversion ----------");
console.log(String(num));
console.log(String(bool));

// Boolean Conversion
console.log("\n Boolean Conversion -----------");
console.log(Boolean(num));
console.log(Boolean(str)); // empty string become false , space is become true

//