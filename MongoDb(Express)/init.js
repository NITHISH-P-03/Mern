//this is for intializing database for sample data
const mongoose=require("mongoose");

const Chat = require("./models/chat.js");

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
    
}
main().then(()=>{console.log("Connected to MongoDB")})
.catch((err)=>{console.log(err)});


let allChats=[{
    from:"Nithish",
    to:"Abdevilliers",
    message:"Hey man Whats Up",
    created_at: new Date(),
},{
    from:"Kholi",
    to:"Abdevilliers",
    message:"Hey mate What are You doing",
    created_at: new Date(),
},{
    from:"Steve Smith",
    to:"Warner",
    message:"Let get into this",
    created_at: new Date(),
},{
    from:"Chris Gayle",
    to:"Bravo",
    message:"Lets sing Champion Champion song",
    created_at: new Date(),
},{
    from:"Kl",
    to:"Pant",
    message:"I am from Bengaluru",
    created_at: new Date(),
}];

Chat.insertMany(allChats);