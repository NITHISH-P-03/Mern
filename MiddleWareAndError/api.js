const express=require("express");
const app=express();
let port=8080;
app.listen(port,()=>{
    console.log("server is running on port "+port);
});


//Here we are seeing whether the password is passed in the query string inorder to get data
//here we use middleware for checking in the particular route

// app.use("/api",(req,res,next)=>{
//     let {token}=req.query;
//     if(token==="giveaccess"){
//         //inorder to check go to url /api?token=giveaccess
//         next();//which executes the get of the that api
//     }
//     else{
//         res.send("ACCESS DENIED");
//     }
// });



// app.get("/api",(req,res)=>{
//     res.send("Welcome to the api");
// })



//Another method
const checkToken=("/api",(req,res,next)=>{
    let {token}=req.query;
    if(token==="giveaccess"){
        //inorder to check go to url /api?token=giveaccess
        next();//which executes the get of the that api
    }
    throw new Error("Access Denied!");
});

app.get("/api",checkToken,(req,res)=>{
    res.send("Welcome to the api");
})