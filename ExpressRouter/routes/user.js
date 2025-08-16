const express=require("express");
const router=express.Router();


//Index - users
router.get("/",(req,res)=>{   //here the route should be /users but we are giving common in server.js
     res.send("This is Index");
})

//show
router.get("/:id",(req,res)=>{
    res.send("This is Show")
});

//post
router.post("/",(req,res)=>{
    res.send("This is Post");
})

//delete
router.delete("/:id",(req,res)=>{
    res.send("This is Delete");
})

module.exports=router;