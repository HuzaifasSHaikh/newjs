// =====================
// Table of Contents
// =====================
// 1. Array Modification or update
// 2. Array Methods: push, pop, shift, unshift, splice, slice, reverse, sort
// 3. Array Iteration: forEach, map, filter, reduce, find, some, every
// 4. Destructuring and Spread Operator
// 5. Practice Questions

// =====================
// 1. Array Modification
// =====================

// let arr = [11,12,36,4,25];
// arr[3] = 56;
// console.log(arr);

// =====================
// 2. Array Methods
// =====================

// push
// let arr = [1,2,3,4,5];
// arr.push(70000);   // adds elemnt at the end of and array
   
// pop
// let arr = [1,2,3,4,5];
// arr.pop();         // removes an element from end of an array

// shift
// let arr = [1,2,3,4,5];
// arr.shift();       // removes an element from the start of an array

// unshift
// let arr = [1,2,3,4,5];
// arr.unshift(0);    // adds an element at the start of the array

// splice
// let arr = [1,2,3,4,5];
// arr.splice(2,1);       // (from where which index, how many) removes 3

// slice
// let arr = [1,2,3,4,5];
// let newarr = arr.slice(0,3);
// console.log(newarr);   [1,2,3]    // return back value stored in variable, (from which index, till index)

// reverse
// let arr = [1,2,3,4,5,6];
// console.log(arr.reverse());  //[ 6, 5, 4, 3, 2, 1 ] kisi array ko ulta krna

// sort
// let arr = [11,62,3,4,25];
// let srr = arr.sort(function(a,b){
//     return b-a;
// });
// console.log(srr); // array ka method jo function accept krta hai woh parameter ke variable me bari bari jata hai or return me condtiton batai hoti hai woh ja kr variable me save ho jata hai or sort krta hai dia hwa array 

// =====================
// 3. Array Iteration
// =====================

// forEach
// let arr = [1,2,3,4,5,6];
// arr.forEach(function(val){
//      console.log(val+5);
// });

// map
// let arr = [1,2,3,4,5,6];
// let newarr = arr.map(function(val){
//  return 12;
// });
// console.log(newarr);

// filter
// let arr = [1,2,3,4,5,6,7,8];
// let newarr =  arr.filter(function(val){
//    if(val > 4) return true;
// });
// console.log(newarr); // [5,6,7,8] // filter kia condition lagai is array me se 4 se bari value nikal do 

// reduce
// let arr = [1,2,3,4,5,6];
// let newarr = arr.reduce(function(accumulatior, val){
//    return accumulatior + val;
// },0);
// console.log(newarr);

// find
// let arr = [
//    {id:1 , key: 1},
//    {id:2 , key: 2},
//    {id:3 , key: 1}
// ];
// let newarr = arr.find(function(val){
//    return val.key === 1;
// });
// console.log(newarr);

// some
// let arr = [10,30,32,90];
// let any = arr.some(function(val){
//   return val > 100;
// });
// console.log(any);  ture in 85 false in 100

// every
// let arr = [10,30,32,90];
// let eve =  arr.every(function(val){
//    return val > 5;
// });
// console.log(eve);

// =====================
// 4. Destructuring and Spread Operator
// =====================

// Destructuring
// let arr = [1,2,3,4,5];
// let [a,b] = arr;
// console.log(arr[a]);

// Spread operator
// let arr = [1,2,3,4,5,6,7,8,9];
// let arr2 = [...arr];
// arr2.pop();
// console.log(arr2);

// =====================
// 5. Practice Questions
// =====================

// Create an array with 3 fruits and print the second fruit
// let fruit = ["apple","grapes","bannana"];
// let fruti= fruit[1];
// console.log(fruti);

// Add mango at the end, pineapple at the beginning
// let fruits = ["Apple", "Banana"];
// fruits.push("mango");
// fruits.unshift("Pineapple");
// console.log(fruits);

// Replace "Bannana" with "Kiwi"
// let fruits = ["Apple", "Bannana"];
// fruits.pop();
// fruits.push("Kiwi");
// console.log(fruits);

// Difference between .push() and .unshift()
// push adds at end, unshift adds at start

// Remove the last item
// let numbers = [1,2,3,4];
// numbers.pop();
// console.log(numbers);

// Insert "Red" and "Blue" at index 1
// let color = ["Green", "Yellow"];
// color.splice(1,0, "Red", "Blue");
// console.log(color);

// Extract only the middle 3 elements
// let items = [1,2,3,4,5,6];
// let newItems = items.slice(2,5);
// console.log(newItems);

// Sort alphabetically and reverse
// let names = ["Zara", "Ahemd","Sufyan","Mira", "Talha"];
// names.sort();
// names.reverse();
// console.log(names);

// Map to square each number
// let arr = [1,2,3,4];
// let newarr = arr.map(function(val){
//   return val * val;
// });
// console.log(newarr);

// Filter to keep numbers greater than 10
// let arr = [5,12,8,20,3];
// let newarr = arr.filter(function(val){
//    return val > 10;
// });
// console.log(newarr);

// Reduce to find the sum
// let arr = [10,20,30];
// let kuchbhi = arr.reduce((accmulator,val)=>{
//       return accmulator + val;
// },0);
// console.log(kuchbhi);

// Find first number less than 10
// let arr = [12,15,3,8,20];
// let kuchbhi = arr.find((val)=>{
//   return val < 10;
// });
// console.log(kuchbhi);

// Some: any student scored below 35
// let score = [45,60,28,90];
// let studentScore = score.some((val)=>{
//    return val < 35;
// })
// console.log(studentScore);

// Every: all numbers even
// let arr = [2,4,6,8,10];
// let newarr = arr.every((val)=>{
//    return  val % 2 === 0;
// });
// console.log(newarr);

// Destructure to get first and last name
// let fullName = ["Huzaifa", "Shaikh"];
// let [firstName,lastName] = fullName;
// console.log(fullName[1]);
// console.log(firstName);

// Merge two arrays using spread
// let a = [1,2];
// let b = [3,4];
// let c = [...a,...b];
// console.log(c);




