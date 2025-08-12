// for (let i = 1; i <= 5; i++) {
//  if (i === 3) continue;
//  console.log(i); // Skips 3
// }

// iteration in string or arrays

// for(let chahca of "Sheryians"){
//     console.log(chahca);
    
// }

// looping through an array
// let nums = [10, 20 , 30];

// nums.forEach((kch)=>{
//     console.log(kch);
    
// })

// for in - objects (and array if needed) 

// let user = {
//     fName : "Huzaifa",
//     age : 25
// };

// for(let kuchBhi in user){
//     console.log(kuchBhi, user[kuchBhi]);
    
// }
// 1 to 10
// for(let i= 1; i<11; i++){
//     console.log(i);
// }

// print even numbers that are divisible by 2 

// for(let j= 1; j<21; j++){
//  if(j % 2 === 0){
//    console.log(j);
   
//  }
  
  
// }

// reverse a string using a loop

// let revName = "lockey";
// let revesed = "";

// for(let i = revName.length -1; i>= 0; i--){

//     revesed += revName[i];    
// }
// console.log(revesed);

// Use continue to skip a specific number
// for(let i= 1; i<=10; i++){
//     if(i ===5 ){
//         continue;
//     }
//   console.log(i);
  
// }

// Guess number game – use while to ask until correct

// let j =1;
// while (j<=10) {
//     if(j === 6){
//         console.log("You can move");
        
//     }
//     j++;
// }

// triangle pattern

// let rows = 5;

// for (let i = 0; i < rows; i++) {
//     let pattern = ""; // har row ka pattern yahan banega

//     // Leading spaces (taake triangle center aligned ho)
//     for (let j = 0; j < rows - i - 1; j++) {
//         pattern += " ";
//     }

//     // Stars and spaces (beech ka logic)
//     for (let k = 0; k < 2 * i + 1; k++) {
//         if (k === 0 || k === 2 * i || i === rows - 1) {
//             pattern += "*";
//         } else {
//             pattern += " ";
//         }
//     }

//     console.log(pattern);
//     // console.log(rows - i-1);
//      // ek line me puri row print karo
// }
