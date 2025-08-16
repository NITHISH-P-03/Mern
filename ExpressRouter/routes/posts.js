const express=require("express");
const router=express.Router();


//Index - users
router.get("/",(req,res)=>{   //here the route should be /users but we are giving common in server.js
     res.send("This is Post Index");
})

//show
router.get("/:id",(req,res)=>{
    res.send("This is post Show")
});

//post
router.post("/",(req,res)=>{
    res.send("This is Post post");
})

//delete
router.delete("/:id",(req,res)=>{
    res.send("This is post Delete");
})

module.exports=router;