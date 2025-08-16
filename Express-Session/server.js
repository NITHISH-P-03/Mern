const express=require("express");
const app=express();
const session=require("express-session");
const port=8080;
const flash=require('connect-flash');
const path=require("path");

app.set("views engine","ejs");
app.set("views",path.join(__dirname,"views"));

//session which client is requesting the server and server requesting the client
const sessionOptions={
    secret:"mysupersecretstring"
    ,resave:false
    ,saveUninitialized:true
}

app.use(session(sessionOptions));
/*here express session when the same user go for link in another tab the session id will be same 
but you go and login in another browser the seesion will not be same but you open in the other tab its 
session will be same like amazon */

//here we are using flash for displaying flash messages
app.use(flash());


app.use((req,res,next)=>{
    res.locals.msg=req.flash("success");
    res.locals.errormsg=req.flash("error");
    next();
})

app.get("/test",(req,res)=>{
    res.send("Hello World!");
});

//here lets track the user the number of times visiting the same session

// app.get("/reqcount",(req,res)=>{
//     if(req.session.count){
//         //here count is not an inbuilt variable it is just user defined variable
//         req.session.count++;
//     }
//     else{
//         req.session.count=1;
//     }

//     res.send(`You sent a request ${req.session.count} times`);
// });




//here let see how we can use data from only page to antoher page by session
app.get("/register",(req,res)=>{
    //console.log(req.session); //gives the details of the cookies
    let {name="anonymous"}=req.query;
    req.session.name=name;
   // res.send(name);
   //we are useing flash
   if(name==="anonymous"){
    req.flash("error","Please enter your name"); //it triggers only the error thing /hello route
   }
   else{
    req.flash("success","User Register Successfully");
   }
    //key : value pair
   res.redirect("/hello"); //directly redirects to another route
    //here now the name which is declared using req.session can be used in another route aswell
});

app.get("/hello",(req,res)=>{
    //res.send(`Hello ${req.session.name}`);

    //locales is used to directly pass the variables in render.ejs files

    //this can be stored in middlewares
    // res.locals.msg=req.flash("success");
    // res.locals.errormsg=req.flash("error");

    //now where the msg is there in ejs files there it will flash the message


   // res.render("page.ejs",{name:req.session.name,msg:req.flash("success")});
    res.render("page.ejs",{name:req.session.name});
});



app.listen(port,(req,res)=>{
    console.log(`server is running on port ${port}`);
});