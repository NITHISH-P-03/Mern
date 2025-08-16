const express=require("express");
const app=express();
const port=8080;
app.listen(port,()=>{
    console.log(`Server is running in the port ${port}`);
})
//app.use can be used both in get and post
app.use(express.urlencoded({extended: true}));
app.use(express.json())
// this is given in post function just go and check

app.get("/",(req,res)=>{
    res.send("Hello,World!");
})

//The method used in the form and route
app.get("/register",(req,res)=>{
    //only get method will pass info through query string 
    let {user,password}=req.query;
    //user and password inside the object must be same as name given  in input
    res.send(`Standard get Request ${user}`);
})

app.post("/register",(req,res)=>{

    //post method passes info through request body
    //• Set up POST request route to get some response
    //• Parse POST request data
    /*app.use(express.urlencoded({ extended: true }));
      app.use(express.json());
     */
    //if we dont use this above middleware then it will give undefined because we need to make the thing in express readable format
    console.log(req.body);//body contains all the info of post
    let {user,password}=req.body
    res.send(`Standard Post request ${user}`);
})