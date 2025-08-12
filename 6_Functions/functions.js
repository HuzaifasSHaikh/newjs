// =====================
// Function Declaration
// =====================

// function sum(a, b) {
//   return a + b;
// }
// let total = sum(5, 10);
// console.log(total);

// =====================
// Function Stored in Variable
// =====================

// const greet = () => {
//   console.log("Hi");
// };
// greet();

// =====================
// Default, Rest, Spread
// =====================

// Default Parameters
// function multiply(a = 1, b = 1) {
//   return a * b;
// }

// Rest Parameter Example
// function abcd(a, b, c, ...val) {
//   console.log(a, b, c, val);
// }
// abcd(1, 2, 3, 4, 5, 6);
// Output: 1 2 3 [4, 5, 6]

// =====================
// Return Statement
// =====================

// function wapis() {
//   return 12;
// }
// let val = wapis();
// console.log(val);

// =====================
// Higher Order Functions (HOF)
// =====================

// Accepting a function as parameter
// function hof(kuchbhi) {}
// hof(function () {});

// Returning a function
// function hof() {
//   return function () {
//     console.log('hehhehe');
//   }
// }
// hof()(); // Calls returned function

// =====================
// Pure vs Impure Functions
// =====================

// Pure function: does not modify outside state
// let a = 12;
// function abcd() {
//   console.log("hehhehehhe");
// }

// Impure function: modifies outside state
// function hui() {
//   a++;
// }

// =====================
// Closures
// =====================

// function abcd() {
//   let a = 12;
//   return function () {
//     console.log(a); // Uses parent variable
//   }
// }

// =====================
// Lexical Scoping
// =====================

// function abcd() {
//   let a = 12;
//   function defg() {
//     let b = 13;
//     function ghij() {
//       let c = 14;
//     }
//   }
// }

// =====================
// IIFE (Immediately Invoked Function Expression)
// =====================

// (function () {
//   console.log('hehehhehee');
// })();

// =====================
// Hoisting
// =====================

// Function statement is hoisted
// abcd();
// function abcd() {
//   console.log("hhehehehhe");
// }

// Function expression is NOT hoisted
// abcd();
// let abcd = function () {
//   console.log('hehhehreh');
// };

// =====================
// Rest Parameter Example: Get Total Score
// =====================

function getScore(...score) {
  let total = 0;
  score.forEach((val) => {
    total = total + val;
  });
  return total;
}
console.log(getScore(10, 12, 14, 18));


