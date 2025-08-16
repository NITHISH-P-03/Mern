//Here index.js is a Special File which is used for combining all the other files in the current folder
apple=require("./apple");
banana=require("./banana");
orange=require("./orange");

fruits=[apple,banana,orange];
module.exports=fruits;
