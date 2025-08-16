let express=require("express");
const app=express();

let port=8080;
const path=require("path");//This line imports the built-in Node.js path module, which provides utilities for working with file and directory paths.

app.use(express.urlencoded({extended: true})); 
//This line is used to parse incoming request bodies in a middleware before your handlers, specifically for URL-encoded data.

//USING UUID PACKAGE FOR CREATING UNIQUE IDS
const {v4:uuidv4}=require('uuid');
uuidv4(); 

//Using method-overide package for using patch put delete methods
const methodOverride = require("method-override")

//A template engine is a software component that enables the separation of the presentation layer from the business logic in web applications. It allows developers to create dynamic HTML pages by embedding programming logic within HTML templates.
app.set("view engine","ejs");//: This line sets the template engine for the Express application.
app.set("views",path.join(__dirname,"views"));//This line defines the directory where the view templates are located
app.use(express.static(path.join(__dirname,"public")));//This line sets up a static file serving middleware for the application.
app.use(methodOverride('_method'))

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
});

app.get("/",(req,res)=>{
    res.send("This is Home Page")
})

let posts=[
    {username:"Nithish",content:"I am an Engineer",id:uuidv4()},{username:"Abdevilliers",content:"I am an SouthAfrican",id:uuidv4()},
    {username:"Steven Smith",content:"I am an Australian",id:uuidv4()}
]

//Let us used /posts as the main Api
app.get("/posts",(req,res)=>{
    //lets send the Posts array to ejs file
    res.render("index.ejs",{posts});
}) 


app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
})

app.post("/posts",(req,res)=>{
    //console.log(req.body);
    let{username , content}=req.body;
    let id=uuidv4();
    posts.push({id,username,content});
   // res.send("post request Sending");
   //when we want to redirect any page we can use res.redirect(url)
   res.redirect("/posts");
})


app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=> id === p.id);
    res.render("show.ejs",{post});
})

app.patch("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let newContent=req.body.content;
    let post=posts.find((p)=>id===p.id);
    post.content=newContent;
    res.redirect("/posts")
})
app.get("/posts/:id/edit",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=> id === p.id);
    res.render("edit.ejs",{post});

})

app.delete("/posts/:id",(req,res)=>{
    let {id}=req.params;
    posts=posts.filter((p)=>id!==p.id);
    res.redirect("/posts");
})