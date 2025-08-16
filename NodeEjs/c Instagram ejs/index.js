let express=require("express");
const app=express();
app.set("view engine","ejs")


//for static files - when we have css js html files and we want to use them in ejs
app.use(express.static("public"));


app.get("/",(req,res)=>{
    res.render("home.ejs");
})
 

//Instagram Ejs
//by using this route: /ig/:username
app.get("/ig/:username",(req,res)=>{
    let {username} = req.params; //route
    const instaData = require("./data.json"); //getting data from file
    const data = instaData[username]; //here username we are giving is which is declared
    //in the file ex:cats,dogs other than that it wont work

    //if we are searching other than that data it gives error so
    if(data){
        res.render("instagram.ejs",{data});
    }
    else{
        res.render("error.ejs");
    }
    
}) 


const port = 8080;
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
});
