// types of datatypes
// Primitive types store directly
// reference type - stored as memory references

// Primitive types
// 1 - String -> Text 
// "Hello", "Aptech"

// 2 - Number -> Any Numeric Value
// 3, -99, 3.14

// 3 - Boolean -> True of false
// true, false

// 4 - undefined -> Variables declared but not assigned 
// let x ; -> x is undefined

// 5 - Null -> Intentional empty value 
// let x = null;

//6- Symbol -> Unique identifier(rarely used)

//7- BigInt -> very large interger
// 1234567895465n ;

// reference data types 
// object -> {name : "Huzaifa", age, 26}
// Array -> [10, 20, 30]
// Function -> function greet () {}
// type of operator 

// typeof "Huzaifa"       // string
// typeof 99              // number
// typeof true / false    //  Boolean
// typeof undefined       //  Undefined
// typeof null            //  object <- Known bug
// typeof []              // object
// typeof {}              // object
// type of function (){}  // functions

// console.log(5=="5"); // true 
// console.log(5==="5"); //  false === type safety

// truthy and falsy values

// falsy values 
// false , 0, "" , null, undefined, NaN

// everything else is truthy , including
// "0", "False", [], {} , function(){}
// ex if("0") => console.log("runs"); output // "0" non-empty string = truthy 