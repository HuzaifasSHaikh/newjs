// =====================
// Table of Contents
// =====================
// 1. Object Creation & Access
// 2. Nesting & Deep Access
// 3. Destructuring
// 4. Looping Through Objects
// 5. Object.keys, Object.entries
// 6. Object Copying & Cloning
// 7. Optional Chaining
// 8. Computed Properties
// 9. Special Keys & Dynamic Access
// 10. Practice Questions

// =====================
// 1. Object Creation & Access
// =====================

// let obj = {
//     name : "Huzaifa",
//     age : 24
// };
// access kr rhy han
// console.log(obj.age);
// // or
// console.log(obj['name']);

// let aa = "name";
// dynamically acess kia 
// console.log(obj[aa]); //output huzaifa 
// aik vaiable ki value usko obj me dhoondna jesy kesy se aik variable me let bb = age too obj[bb] in obj 25

// =====================
// 2. Nesting & Deep Access
// =====================

// const user = {
//     name: "Huzaifa",
//     age : 24,
//     adress : {
//        area: "ABC",
//        street: 123,
//        location : {
//         lat : 462001,
//         lng : 77.4,
//        },
//     },
// };

// // console.log(user.adress.location.lng);  // 77.4
// // ham bari bari lines jesy yeh log me likhi hai isko chota kr skty han 
// let {lat,lng} = user.adress.location;
// console.log(lat); // 462001
// console.log(lng); // 77.4
// destructuring  

// =====================
// 3. Looping Through Objects
// =====================

// let obj = {
//     name : "Huzaifa",
//     age : 24,
//     email : 'Test@ test.com'
// };

// for(let key in obj){
//     // console.log(key); key access hwi obj me 
//     // console.log(obj[key]); // ab key or uski value
//     console.log(key,obj[key]); // ab key or uski value dono print hongi
// }

// =====================
// 4. Object.keys, Object.entries
// =====================

// let obj = {
//     name : "Huzaifa",
//     age : 24,
//     email : 'Test@ test.com'
// };

// console.log(Object.keys(obj));  //[ 'name', 'age', 'email' ]
// console.log(Object.entries(obj));   // [ [ 'name', 'Huzaifa' ], [ 'age', 24 ], [ 'email', 'Test@ test.com' ] ]

// object ki sari keys ko array me dal deta hai [ 'name', 'age', 'email' ]

// =====================
// 5. Object Copying & Cloning
// =====================

// let obj = {
//     name : "Huzaifa",
//     age : 24,
//     email : 'Test@ test.com'
// };

// let obj2 = {...obj}; // copy hogia

// let obj2 = Object.assign({},obj);
// let obj2 = Object.assign({price: Infinity},obj);
// { price: Infinity, name: 'Huzaifa', age: 24, email: 'Test@ test.com' }
// console.log(obj2);
// same thing can be done using spread ... operator

// deep cloning
// let obj = {
//     name : "Huzaifa",
//     age : 24,
//     email : 'Test@ test.com',
//     adress : {
//         city:  "Lahore",
//         meter: 20000
//     },
// };
// let obj2 = JSON.parse(JSON.stringify(obj));
// // console.log(obj2);
// let change = obj2.adress.city = "Karachi";
// console.log(obj2);
// console.log(obj);

// deep clone an object phely usko string me convert kia then parse kr ke uski value aik variable me store kr di

// object me shuru ki values to copy ho jatin han lekin jab nested atta hai to wapis referenec pass krta hai

// =====================
// 6. Optional Chaining
// =====================

// optional chaning ke ho skta hai iske agay wala na ho to 
// console.log(obj?.adress?.city); // undefiend erroe mat dena

// =====================
// 7. Computed Properties
// =====================

// let role = "admin";
// let obj = {
//     name : "Huzaifa",
//     age : 24,
//     email : 'Test@ test.com',
//     adress : {
//         city:  "Lahore",
//         meter: 20000
//     },
//     //admin or value
//     [role] : "Huzaifa",
// };

// console.log(obj);

/*
{
  name: 'Huzaifa',
  age: 24,
  email: 'Test@ test.com',
  adress: { city: 'Lahore', meter: 20000 },
  admin: 'Huzaifa'
}
*/

// =====================
// 8. Special Keys & Dynamic Access
// =====================

// can an object key ba a number or boolean? try this

// const obj = {
//     true : "yes",
//     42: "answer",
// };
// console.log(obj[42]);  // answer han ho sakti hai 

// access the value of "first-name" from this object

// const user = {
//     "first-name" : "Huzaifa",
// };
// console.log(user["first-name"]); 
 
// given a dynamic key let key = "age", how will you access user[key]?

// let key = "age";
// const user = {
//     age : 26,
// };
// console.log(user[key]); // 26 ans

// from the object below print the latitude;

// const location = {
//     city: "Karachi",
//     coordinates : {
//         lat: 23.2,
//         lng: 77.4,
//     },
// };
// console.log(location.coordinates.lat);

// let {lat} = location.coordinates;
// console.log(lat);

//  destructure the key "first-name" as a variable called firstname inntresting hai kyun ki yeh string hai

// const user = {
//     "first-name" : "Huzaifa",
// };
// traditinatio method jo uper kia hai wesy nahi hoga esy hoga

// let {"first-name": kuchbhi} = user;
// console.log(kuchbhi);

// =====================
// 9. Practice: Looping & Entries
// =====================

// const course = {
//     title : "JavaScript",
//     duration : "4Weeks"
// };
// for(let kuchbhi in course){
//     console.log(kuchbhi,course[kuchbhi]);
//     // title JavaScript
//     // duration 4Weeks
// }

// use Object.entries to print all key values pairs

// const course = {
//     title : "JavaScript",
//     duration : "4Weeks"
// };

// console.log(Object.entries(course));
// console.log(Object.entries(course).forEach((val)=>{
//     // console.log(val);
//     console.log(val[0] + ": " + val[1]);
    
// }));

// console.log(val)
// [ 'title', 'JavaScript' ]
// [ 'duration', '4Weeks' ]

// [ [ 'title', 'JavaScript' ], [ 'duration', '4Weeks' ] ]

// =====================
// 10. Cloning & Dynamic Assignment Practice
// =====================

// cloning quwstion

// const obj1 = {info : {score:80}};

// let obj2 = JSON.parse(JSON.stringify(obj1));
// console.log(obj2);
// console.log(obj2.info.score = 100); // 100
// console.log(obj1); // 80

// use a variable to dynamically asssign a property 

// const key = "role";

// let obj = {
//     name : "Huzaifa",
//     [key] : "admin"
// };
// console.log(obj[key]); // admin
