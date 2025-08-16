const { faker } = require("@faker-js/faker");
const mysql = require("mysql2");
const express= require("express");
const app=express();
let port=8080;
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
});
const path=require("path");
const methodOverride=require("method-override");
app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("views", path.join(__dirname,"/views"));

//Creating fake email pass user etc
//the comment part can be deleted after storing into the database
// getRandomUser = () => {
//   return [
//     faker.string.uuid(),
//     faker.internet.username(), // before version 9.1.0, use userName()
//     faker.internet.email(),
//     faker.internet.password(),
//   ];
// };

// let data=[];
// for(let i=1;i<=100;i++){
//     data.push(getRandomUser());
// };

//connecting with the database

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'storage',
    password: 'akshayaa317@'
 });


//Fetch & show total number of users on our app

app.get("/",(req,res)=>{
    //res.send("Home Page");
    let q="SELECT COUNT(*) FROM user";
    try{
        connection.query(q,(err,result)=>{
            if(err) throw err;
            console.log(result); 
           //for total users we treat result as array and from that if we give key it gives value
          let data=result[0]['COUNT(*)'];
          res.render("home.ejs",{data});
        //res.send(result);
        });
    }
    catch(err){
        console.log(err);
        res.send("some error occured");
    }
});



app.get("/users",(req,res)=>{
    let q="SELECT * FROM user";
    try{
        connection.query(q,(err,users)=>{
            if(err) throw err;
            res.render("show.ejs",{users});
            //res.send(users);
        });
    }
    catch(err){
        console.log("Some error has been occured");

    }
});


//edit
app.get("/users/:id/edit",(req,res)=>{
    let {id}=req.params;
    let q =`SELECT * FROM user WHERE id='${id}'`;
    //here we get some id 
    //from that id we are search from username in database
    try{
        connection.query(q,(err,result)=>{
            if(err) throw err;
            let user=result[0];
            res.render("edit.ejs",{user});
            //res.send(users);
        });
    }
    catch(err){
        console.log("Some error has been occured");

    }
});


app.patch("/user/:id",(req,res)=>{
 //   res.send("updated Successfully");
 let {id}=req.params;
    let q =`SELECT * FROM user WHERE id='${id}'`;
    //here we get some id 
    //from that id we are search from username in database
    let {password:formpass,username:newusername}=req.body;
    try{
        connection.query(q,(err,result)=>{
            if(err) throw err;
            let user=result[0];
            if(formpass!=user.password){

                res.send("Password is Incorrect");
            }
           
            
            else{
                let q1 =`UPDATE user SET username='${newusername}' WHERE id='${id}'`;
                connection.query(q1,(err,result)=>{
                    if(err) throw err;
                   // res.send(result);
                   res.redirect("/users");
                });
            }
        });
     }
    catch(err){
        console.log("Some error has been occured");

    }
})