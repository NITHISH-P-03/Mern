//this is basic express is a package in js installed by npm
//to install any package check in npm website

/*This line imports the Express library, which is a web application framework for Node.js. */
const express = require("express");
const app = express();

/*This line initializes an instance of an Express application, allowing you to define routes and middleware. */

/*  *Ports are the logical endpoints of a network
connection that is used to exchange information
between a web server and a web client.
 */

let port = 3000; //8080

//listen creates a web server and listens for continous api requests
app.listen(port, () => {
  /*This line starts the server and makes it listen on the specified port (3000).  */
  console.log(`The app is listening in port ${port}`);
});





//we can see it creates a web server and it continously listens and doesnt stop
//to stop the server press ctrl+c

//app.use  is used to handle all api requests
// app.use((req,res)=>{
//     //req=request res=response

//     console.log("The Request Recieved");

//     //to send the response when the server is started
//    // res.send("This is the First Response");
//     let code="<h1>Fruits</h1><ul><li>Apple</li><li>Orange</li></ul>";
//     res.send(code);
// })

/*In the provided code, app.use is set up to handle all incoming requests. 
It logs a message to the console and sends a response back to the client. */


/*app.use is used to mount middleware functions in an Express application.
 Middleware functions are functions that have access to the request object (req), 
 the response object (res), and the next middleware function in the application’s
  request-response cycle. */








//Routing
//ROuting refers to determining how an application ot a client
//request to a particular endpoint

//order always req,res
app.get("/", (req, res) => {
  res.send("This is the root Path");
});

app.get("/apple", (req, res) => {
  res.send("This is the apple Path");
});

//if user asks other path which doesnt exits
// app.get("*",(req,res)=>{
//     res.send("This is the default Path");
// });

app.post("/", (req, res) => {
  res.send("This is the post request");
});

//"/:username/:id"
app.get("/:username/:id", (req, res) => {
  //console.log(req.params);
  let { username, id } = req.params;
  // res.send(`This is the Username ${username}`);

  let HtmlStr = `<h1>WelCome to the Page ${username} </h1>`;
  res.send(HtmlStr);
});

/* This route handles GET requests to any URL that matches the pattern /:name, where :name is a dynamic parameter. This means that 
whatever value is provided in the URL will be captured as the name parameter. */

/*Request Object (req):

Contains information about the HTTP request made by the client, including parameters, query strings, headers, etc. */

/*
Response Object (res):

Used to send a response back to the client. */

/*This line extracts the name parameter from the req.params object. If a user accesses the URL /john, name will be assigned the value "john" */


/*req.params is a property of the request object (req) in Express.js that contains route parameters. These parameters are part of the URL and are used to capture dynamic values from the URL when defining routes. */

//Query Strings
app.get("/search", (req, res) => {
  let { q } = req.query;
  res.send(`<h1>This is are the query= ${q}`);
});
