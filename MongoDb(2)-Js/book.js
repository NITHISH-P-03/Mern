const mongoose = require('mongoose');

 async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/amazon');
 }

 main().then((res)=>{
    console.log("Connection was Successful");
 }).catch(err => console.log(err));


  const bookSchema=new mongoose.Schema({
     title:{    //title:String  both has same meaning but 1st is used when we define validations or constraints
        type:String,  
        required:true //this is similar to not null in sql
        ,maxLength:20   
     },
     author:{type:String},
     price:{type:Number
        ,//min:1 //if this rule doesnt follow
        min:[1,"Enter the Valid Price"]
     },
     discount:{type:Number,default:0},
     category:{
        type:String,
        enum:['Fiction','Non Fiction'] //it checks the given value is in the array
     },
     genre:[String]
  });

  const book=mongoose.model("book",bookSchema);

  const book1=new book({
    title:"Harry Potter",
    author:"J.K. Rowling",
    price:1999,
    category:"Fiction",
    genre:["hauted","fantasy"]
  });
  book1.save().then((res)=>{
    console.log(res);
  }).catch((err)=>{
    console.log(err)});

//all validations works only while Inserting not while updating
  book.findByIdAndUpdate("677887762e7ead7c3519ccf4",{price:-500}); //it updates without checking any validations or constraints

  //if we want the data should match the constraint
  book.findByIdAndUpdate("67788a087a72d03ad64ce0b0",{price:-500},{runValidators:true}).then((res)=>{
    console.log(res);
  }).catch((err)=>{
    console.log(err.errors.price.properties.message);
  })
  
  
  //it updates without checking any validations or constraints