const mongoose=require("mongoose");
const {Schema}=mongoose;

main().then(()=>{
    console.log("Connected to MongoDB");
}).catch((err)=>{
    console.log("Error connecting to MongoDB",err);
})

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
}

const userSchema=new Schema({
    username:String,
    email:String
})

const postSchema=new Schema({
    content:String,
    likes:Number,
    user:{
        type:Schema.Types.ObjectId,
        ref:"User"
    }
});


const User=mongoose.model("User",userSchema);
const Post=mongoose.model("Post",postSchema);



let addData=async()=>{
    // let user1 =new User({
    //     username:"klRahul",
    //     email:"Klr@gmail.com"
    // });
    let user=await User.findOne( {username:"klRahul"});

    let post3=new Post({
        content:"Same User?",
        likes:10,
    });
    
    post3.user=user;
    //await user1.save();
  await post3.save();
}

//addData();


const getData=async()=>{
    let result=await Post.findOne({}).populate("user");
    console.log(result);
}
getData();


// const del=async()=>{
//     // await Post.findByIdAndDelete('6793775d86a657c96b21df27');
    

// }

// del();