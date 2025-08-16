/*Templating 
EJS (Embedded JavaScript templates)
EJS is a simple templating language that lets you generate HTML markup with plain JavaScript.

//when ever we want to have same template then just blueprint or main thing is given
//Example : instagram doest create html states for every account
but simply gives the template or blueprint
 */

let express=require("express");
let app=express();
//we can use ejs to render html templates
//ejs is automatically or internally require by express
app.set("view engine","ejs");

//here ejs uses render instead of send
//here render os used because res.render can send big css js files etc

/* So whenever we start the server from the main folder or base folder example 
   we are at NODEEJS folder and form there we are starting the server using 
   node A PART/index.js so it starts the server but
   to run the ejs we should be in the current directory if not it gives error inorder to solve
   const path=require("path") //it is a package
   // app.set("views",path.join(__dirname,"/views")); current directory+views directory  */


   
app.get("/",(req,res)=>{
    res.render("home.ejs");
    //this render will check for home.ejs in view folder so we need to create a folder with
    //name home.ejs and it will automatically render that file 
});

//It is often used to define the view engine, which is responsible for rendering views (HTML templates) in the application.
//is used to specify that the application will use EJS (Embedded JavaScript templates) as its templating engine.


//Interpolation syntax
//it is used for building dynamic  html webpages
//it is used to insert dynamic data into the html template or js data in html
//go and check in html file for interpolartion syntax
//Simply directly using js methods in html file with the help of tags


//Passing the data from the dataBase to ejs file
app.get("/rolldice",(req,res)=>{
    //let us assume we are getting some random number from the database ans stored variable
    let DiceVal=Math.floor(Math.random()*6)+1;
    res.render("rolldice.ejs",{nums :  DiceVal});
    //res.render("rolldice.ejs",{DiceVal :  DiceVal});
    //res.render("rolldice.ejs",{DiceVal});
    //here we are using another argument as object and that object is asseccible in the 
    //rolldice.ejs file
    //here we are passing the data to the ejs file
})

















//basic server route
app.get("/",(req,res)=>{
    res.send("This is Home");
    //res.send can send string,integer,boolean etc but not big files
})


const port=8080;
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
}) 