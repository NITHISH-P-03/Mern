//To understand express Router
//Express ROuter is a way to organize express application such that primary app.js doesnt get bloated

const express=require("express");
const app=express();
const cookieParser=require("cookie-parser");
const users=require("./routes/user.js");
const posts=require("./routes/posts.js");

app.use(cookieParser("sectretcode"));

app.get("/signedcookie",(req,res)=>{
    res.cookie("made-in","India",{signed:true});
    //we are using signed  cookies inorder to protect the data from modifying by the user
    res.send("Sent Signed Cookies");
})

app.get("/verify",(req,res)=>{
    console.log(req.signedCookies);
})

app.get("/",(req,res)=>{
    res.cookie("Greet","Vanakkam"); //cookie have always name:value pair
    res.cookie("India","English"); //cookie have always name:value pair
    res.cookie("name","Abdevilliers"); //cookie have always name:value pair
    res.send("This is Home Page");
});

app.get("/getcookies",(req,res)=>{
    console.dir(req.cookies);
    res.send("Sent you SOme cookies")
})

app.get("/greet",(req,res)=>{
    let { name="anonymous" }=req.cookies;
    res.send(`Hello ${name}`);
})

//here we are created route for users and post
//if we create in single file we might get confused so
//with the help of router object we have kept in seperate file

//here /user is the common part in the route so whenever there is user thing in router it must look into 
//users file 
app.use("/user",users);
app.use("/post",posts);
//example localhosr:/user/abc  here abc is id so it goes to user file and matches it and executes show thing

app.listen(3000,(req,res)=>{
    console.log(`Port is Running on 3000`);
});