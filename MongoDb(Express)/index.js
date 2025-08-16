const express=require("express");
const app=express();
const mongoose=require("mongoose");
const port=8080;

const Chat=require("./models/chat.js"); 

const path=require('path');

const methodOverride=require("method-override");
const ExpressError=require("./ExpressError.js");
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));

//To Handle The Error for Asyn Fucntion use Try and Catch 
async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
    
}
main().then(()=>{console.log("Connected to MongoDB")})
.catch((err)=>{console.log(err)});

app.get("/",(req,res)=>{
    res.send("This is Home Page");
})

//index route for getting all chats
app.get("/chats",async (req,res)=>{
    try{
        let chats=await Chat.find();
    res.render("index.ejs",{chats});
    }
    catch(err){
        next(err);
    }
});

app.get("/chats/new",(req,res)=>{
    res.render("new.ejs");
})


//Even though try and catch works for async function but it is more bulkier code so we can write a function which checks

function asyncWrap(fn){
    return function(req,res,next){
        fn(req,res,next).catch(next(err));
    };
    //this function takes fn a another function which returns a function when we execute that returned function
    //we can get the function which is defined in the argument

}

//Now we can use this function to wrap our async function
//Show Route
app.get("/chats/:id",asyncWrap( async (req,res,next)=>{
    let {id}=req.params;
    let chat=await Chat.findById(id);
    if(!chat){
        next(new ExpressError(404,"There is No Chat"));
    }else{
        res.render("show.ejs",{chat});
    }
   }  
));


//Create Route
//here when empty from,to,message is given it violates the validation of mongoose so it gives validation error
//ao For async Functions you can use try and catch function
app.post("/chats",async (req,res,next)=>{
    try{
        let {from,to,message}=req.body;
      let newChat=new Chat({
        from:from,
        to:to,
        message:message,
        created_at:new Date()
    })
    await newChat.save()
    res.redirect("/chats");
    }catch(err){
        next(err);//here if there is error it goes to error handling middleware
    }
})

app.get("/chats/:id/edit",async (req,res)=>{
  try{
    let {id}=req.params;
    let chat=await Chat.findById(id);
    res.render("edit.ejs", {chat});
  }catch(err){
    next(err);
  }
})

app.put("/chats/:id",async (req,res)=>{
    try{
        let {id}=req.params;
    let {message:newMsg}=req.body;
    let updateChat=await Chat.findByIdAndUpdate(id,{message:newMsg},{runValidators:true,new:true});
    console.log("Message Updated")
    res.redirect("/chats");
    }
    catch(err){
        next(err);
    }
})

app.delete("/chats/:id", async (req,res)=>{
   try{
    let {id}=req.params;
    let deleteChat=await Chat.findByIdAndDelete(id);
    console.log("Chat Deleted");
    res.redirect("/chats");
   }
   catch(err){
    next(err);
   }
})





app.get("/chats/:id/edit",async (req,res)=>{
   try{
    let {id}=req.params;
    let chat=await Chat.findById(id);
    res.render("edit.ejs", {chat});
   }
   catch(err){
    next(err);
   }
})



app.put("/chats/:id",async (req,res)=>{
   try{
    let {id}=req.params;
    let {message:newMsg}=req.body;
    let updateChat=await Chat.findByIdAndUpdate(id,{message:newMsg},{runValidators:true,new:true}
    );
    console.log("Message Updated")
    res.redirect("/chats");
   }
   catch(err){
    next(err);
   }

})


app.delete("/chats/:id", async (req,res)=>{
    try{
        let {id}=req.params;
    let deleteChat=await Chat.findByIdAndDelete(id);
    console.log("Chat Deleted");
    res.redirect("/chats");
    }
    catch(err){
        next(err);
    }
})

const HandleValidationError=(err)=>{
    console.log("For Validation Error . Please Follow The Rules");
    console.dir(err.message);
    return err;
}

//To get the name of the error - create another middle which only prints error name
app.use((err,req,res,next)=>{
    console.log(err.name);
    if(err.name=="ValidationError"){
        err=HandleValidationError;
    }
    next(err);
});

//Error Handling MiddleWare
app.use((err, req, res, next) => {
    const { status = 500, message = "Something went wrong" } = err;
    res.status(status).send(message);
})





app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})