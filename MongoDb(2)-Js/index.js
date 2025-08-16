const mongoose = require('mongoose');

// here these lines are available in the document page of npm website

 //mongoose.connect('mongodb://127.0.0.1:27017/test');//it is used to form connection int the mongoDb  database
//the above line is similar to url [connectionplace://localhost:portnumber/where to connect]
 //let url ="https://localhost:8080/users"

 async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/test');
 }
 //here we are using concept of promises in js
 //here main() is callback function which starts the connection
 main().then((res)=>{
    console.log("Connection was Successful");
 }).catch(err => console.log(err));



 //THE ABOVE THING IS TO MAKE CONNECTIONS WITH THE DATABASE


 //Schema:Schema is  similar to blueprint which defines the shape of the document within that collection
 const userSchema=new mongoose.Schema({
    name:String,//String is a datatype of schema check in documnetion
    email:String,
    age:Number
 });

 //NOW WE ARE CREATING COLLEGE WITH THE BLUEPRINT userSchema

 //this is called model which is used for constructing documnets
 const User/*modelname */   =      mongoose.model("User"/*collectionName */,userSchema);


 
 //both model and collection name should be same

 //collection must be always singular because mongodb converts it into plural
 //ex user=users,employee=employees


 //Inserting the data by using the created template
//  const user1=new User({
//     name:"Nithish",email:"nithish@gmail",age:20
//  });

 //now we must save to database
 //user1.save()
//  user1.save().then(console.log("The Data Saved Successfully"));//it saves to database, THIS METHOD RETURNS PROMISE SO WE CAN USE THEN AND CATCH


//  const user2=new User({
//     name:"Ab",email:"Abde@gmail",age:22
//  });

//  user2.save()
//  .then((res)=>{
//     console.log(res);
//  }).catch((err)=>{
//     console.log(err);
//  });

 //Inserting Many


//  User.insertMany([
//     {name:"Steve Smith",email:"smith@gmail",age:"35"},
//     {name:"Ms Dhoni",email:"Dhoni@gmail",age:"43"},
//     {name:"Jos Buttler",email:"Buttler@gmail",age:"33"},
//     {name:"Chris Gayle",email:"Chris@gmail",age:"46"}
// ]).then((res)=>{
//     console.log(res);
// })



// User.find({age:{$gt:30}})
// .then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// })


User.updateOne({name:"Steve Smith"},{age:31}).then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
}); //it only prints the {acknowledge: true,deletedCount:1} 

User.find({name:"Steve Smith"}).then((res)=>{console.log(res)});

User.findOneAndUpdate({name:"Ms Dhoni"},{age:42}).then((res)=>{console.log(res)});
//it prints the entire data

