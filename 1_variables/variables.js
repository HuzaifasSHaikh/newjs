// variables and declaration

// var old and risky, scoped to function not blocks {} hoisted to the top with undefined value 
var score = 10; // variable decleartion
var score = 20;

// let modern and safe value can be reassigned but not redeclared

let age = 25;
age = 35;

// let age = 40 will not work because of redecleration


// conts Conastant values (scoped to blocks can not be reassigned or redecleared value must be assigned at declearation) 
 const PI = 3.14;
//  PI = 56.2 it will give error 
// but const holds and object{}/ array[] you can still change its content 

const student = { name: "huzaifa" }; 
student.name = "Shaikh";
// console.log(student);

// student = {}; // error

// scope in real life {}
// Block scope {} like in loops, if etc
// function scope -> code inside function {}
// let and const follow block scope
// var ignores block scope - which leads to bugs
{
    var c =5;
    let y = 10;
    const z = 15;
}
// console.log(x); // ✅ 5
// console.log(y); // ❌ ReferenceError
// console.log(z); // ❌ ReferenceError

// hoisting javascript phelay se memoey prepare krta hai code run honay se phelay 
// saary decleration ko top pe le jata hai usko hoisting khetay han 
// lekin var hoisted hota hai and set to undefined
// let const hoisted hotay buut initilized nahi hotay inko phelay access kerny me reference error attay han

// console.log(a);
var a = 10; // undefined 

// console.log(b);
let b = 20; // refrence error

/*
Use const by default. Use let only when you plan to change the value.
Avoid var — it belongs to the past.

*/
//  Declare your name and city using const , and your age using let .
const fullName = "Huzaifa Shahikh";
const city = "Karachi";
