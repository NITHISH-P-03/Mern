//THis is by accessing info from one file to another
let operation=require("./math"); //current directory but another file
console.log(operation);
console.log(operation.sum(2,3));



//Now Let us access info from another folder 

let info=require("./Fruits"); //this file
console.log(info);