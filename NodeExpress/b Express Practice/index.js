const express=require("express");
let app=express()
let port=8080;
app.listen(port,()=>{
    console.log(`The Port is running ${port}`);
})

// app.use((req,res)=>{
//     console.log("request received");
//     res.send("<h1>This is Fruits</h1>");
    
// })


app.get("/",(req,res)=>{
    res.send("<h1>This is Root Path</h1>");
})

app.get("/abdevilliers",(req,res)=>{
    res.send("<h1>This is Abdevilliers</h1>");
})
// This route handles GET requests to the /abdevilliers URL.

app.get("/search",(req,res)=>{
    res.send("This is search");
})


// app.post("/",(req,res)=>{
//     res.send("This is Post Request")
// })

app.get("/:name",(req,res)=>{
    let {name}=req.params;
    let Htmlstr=`The UserName is ${name}`;
    res.send(Htmlstr);
})