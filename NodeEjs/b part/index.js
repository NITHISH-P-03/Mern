let express=require("express");
const app=express();
const port=8080;
app.set("view engine","ejs");
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
});

app.get("/",(req,res)=>{
    res.render("home.ejs");
})

app.get("/rolldice",(req,res)=>{
    let DiceVal=Math.floor(Math.random()*6)+1;
    res.render("rolldice.ejs",{DiceVal});
})


app.get("/ig/:username",(req,res)=>{
    let followers=["Abdevilliers","Kholi","Gayle","Smith"];
    let {username}=req.params; //it gives the parameter which is given in the link
    res.render("instagram.ejs",{username,followers});
})