// // function ke andar function clouser hota hai
// function countForme() {
//     let c = 0;
//     return function(){
//         c++;
//         console.log(c);
        
//     };
// }

// // countForme(); // nahi chala kyun ki yeh variable bana hai lekin return function kr rha hai to isko aik variable me save krain gy
// let ans = countForme();
// console.log(ans());
// console.log(ans());
// console.log(ans());
// console.log(ans());


// this key word

// opps

// function CreateBiscuits(name,price,qty,company,category){
//     this.name = name;
//     this.price = price;
//     this.qty = qty;
//     this.company = company;
//     this.category = category;
// }

// let biscuits1 = new CreateBiscuits("oreo", 10, 5,"peakfreans", "cookies");

// console.log(biscuits1);

// let biscuits2 = new CreateBiscuits("wheatables", 40, 6,"mayfairs", "Digestive");

// console.log(biscuits2);


// function CreatePencil (name,price,color){
//     this.name = name;
//     this.price = price;
//     this.color = color;
// }
// CreatePencil.prototype.company = "Aptech"; // yeh har intance ke sath jai ga jo ke constant rahy ga yeh ham is lia krty han ta ke memory kam use ho 

// CreatePencil.prototype.write = function (text){
//         let h1 = document.createElement("h1");
//         h1.textContent = this.text;
//         h1.style.color = this.color;
//         document.body.append(h1);
//     };

//     // shared memory space bachya 

// let pencil1 = new CreatePencil("Peka", 25, "black");
// let pencil2 = new CreatePencil("Peka", 25, "blue");
   
// console.log(pencil1);


// class CreatePencil {
//     constructor(name,company, price, color) {
//         this.name = name;
//         this.company = company;
//         this.price = price;
//         this.color = color;
//     }

//   erase(){
//     document.body.querySelectorAll("h1").forEach((elem)=>{
//          if(elem.style.color === this.color){
//             elem.remove();
//          }
//     })
//   }

//     write(text){
//         let h1 = document.createElement("h1");
//         h1.textContent = text;
//         h1.style.color = this.color;
//         document.body.appendChild(h1);
//     }
// }

// // Create two pencil objects with different colors
// let pencil1 = new CreatePencil("Dolby", "Dollar", 25, "red");
// let pencil2 = new CreatePencil("Dolby", "Dollar", 25, "black");


/*
What is happening:

The CreatePencil class defines a pencil with properties (name, company, price, color).
The write method creates a new <h1> element with the pencil's color and adds it to the page.
The erase method removes all <h1> elements from the page that match the pencil's color.
Two pencils (pencil1 and pencil2) are created with different colors.
*/