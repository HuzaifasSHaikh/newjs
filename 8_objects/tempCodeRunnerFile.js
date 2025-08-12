let role = "admin";
let obj = {
    name : "Huzaifa",
    age : 24,
    email : 'Test@ test.com',
    adress : {
        city:  "Lahore",
        meter: 20000
    },
    //admin or value
    [role] : "Huzaifa",
};

console.log(obj);