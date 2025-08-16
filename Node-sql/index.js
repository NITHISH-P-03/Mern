// CJS
const { faker } = require('@faker-js/faker');

//requiring mysql
const mysql = require("mysql2");
const express=require("express");
const app=express();
let port=8080;
app.listen(port,()=>{
  console.log(`server is running on port ${port}`);
})





const connection = mysql.createConnection({
    host:'localhost',
    user:'root',
    database:'delta_app',
    password:'akshayaa317@',
});






//SINGLE INSERTION INTO THE USER TABLE

// //let q="SHOW TABLES";
// let q="INSERT INTO user (id,username,email,password) VALUES (?,?,?,?)"; 
// //here ? is known as placeholder when we dont know the values we use that
// let user=["1","user1","user1@gmail","abc1"];
// //here user is the data which will be inserted into the tables
// try{
//     connection.query(/*"SHOW TABLES"*/q,user,(err,result)=>{
//         if(err) throw err;
//         console.log(result);
//     });
// }
// catch(err){
//     console.log(err);
// }

// //we must end connection after establilishing
// connection.end();



getRandomUser=() =>{
  return [
     faker.string.uuid(),
     faker.internet.username(), // before version 9.1.0, use userName()
    faker.internet.email(),
     faker.internet.password(),
  ];
  
};

//now from above lets add bulk data into the data base for that
let data=[];
for(let i=1;i<=100;i++){
  data.push(getRandomUser());
  //the above go to getrandomuser function later it gets the data and pushes into the array
  
}




//MULTIPLE INSERTION INTO THE TABLE
let q="INSERT INTO user (id,username,email,password) VALUES  ?";
let users=[["3","user3","user1@gmai3","abc3"],["2","user2","user2@gmail","abc2"]];
try{
    connection.query(/*"SHOW TABLES"*/q,[data],(err,result)=>{
        if(err) throw err;
        console.log(result);
    });
}
catch(err){
    console.log(err);
}

//we must end connection after establilishing
connection.end();

//now to check the above table go to sql and check





//Now lets use faker for inserting multiple datas into the table database











// getRandomUser=() =>{
//   return {
//     userId: faker.string.uuid(),
//     username: faker.internet.username(), // before version 9.1.0, use userName()
//     email: faker.internet.email(),
//     password: faker.internet.password(),

//   };
// }

//console.log(getRandomUser());