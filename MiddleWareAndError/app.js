const express = require("express");
const app = express();
const ExpressError = require("./ExpressError");

let port = 8080;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

// app.use((req,res)=>{
//     console.log("This is 1st middleWare")
// });

//middleWare Starts with app.use
//here above if we execute the above middle if executes for each request
//due to that only the above executes even if we have other request such ass app.get("/") etc

//inorder to execute both middleware and request

//next is used for calling middleWare if there is no middle ware available it executed the request

//MiddleWare runs every time when ever you start to execute
// app.use((req,res,next)=>{
//     console.log("This is 1st middleWare");
//     next();
// })

// app.use((req,res,next)=>{
//     console.log("This is 2nd middleWare");
//     next();
// })

//Implementing Logger -: Which shows the useful info such as date time of request etc.
app.use((req, res, next) => {
  req.time = new Date(Date.now()).toString;
  console.log(req.method, req.hostname, req.path, req.time); //get,localhost
  next();
});

//MiddleWare with specific Path
// app.use("/api",(req,res)=>{
//     console.log("This is Specific Path");
// })

//Error handling

//Creating Error
app.get("/err", (req, res) => {
  abcd = abcd;
});





const checkToken =
  ("/api",
  (req, res, next) => {
    let { token } = req.query;
    if (token === "giveaccess") {
      //inorder to check go to url /api?token=giveaccess
      next(); //which executes the get of the that api
    }
    //Custom Error
    throw new ExpressError(401, "ACCESS DENIED!");
  });

app.get("/api", checkToken, (req, res) => {
  res.send("Welcome to the api");
});



//Creating a MiddleWar for Handling Erro
app.use((err, req, res, next) => {
  console.log("-------Error------");
  //next(); //here it looks for next non error handling middleware
  //next(err); //here it looks for error handling middleware

  //lets define another error handling middle ware so that we can understand clearly

 // res.send(err);

 let{status=500,message="Some Occurred"}=err;
 res.status(status).send(message);
});

// app.use((err,req,res,next)=>{
//     console.log("-------Error2------");
//     //here we can see both error and error2 is printting
// })

app.get("/", (req, res) => {
  res.send("This is 1st request");
});

app.get("/random", (req, res) => {
  res.send("This is 2nd request");
});

//if none of the above is not found by the user inorder to save from error we can give
app.use((req, res) => {
  // res.send("Page not found!");
  res.status(404).send("Page not found!");
});



//Activiy Create An error Route & Send an Error with 403 Status code
app.get("/admin",(err,req,res)=>{
  throw new ExpressError(403,"Page Not Found")
})