//One To Many Relationships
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

const OrderSchema=new Schema({
    item:String,price:Number,
});


const Order=mongoose.model("Order",OrderSchema);


//here we are passing Order to customer Schema as id or reference thing



const customerSchema=new Schema({
    name:String,
    orders:[{ 
        //here we are giving  id and ref as order that means we are giving other schema as 
        //refernce to this Schema
        type:Schema.Types.ObjectId,
        ref:"Order",
    }]
});

const Customer=mongoose.model("Customer",customerSchema);


const addCustomer = async()=>{
    let cust1=new Customer({
        name:"MS Dholi",
        orders:[],
    });

    let order1=await Order.findOne({item:'Samosa'});
    let order2=await Order.findOne({item:'Dosa'});
    //here pushing the things in Order 

    cust1.orders.push(order1);   //here Order will become orders so
    cust1.orders.push(order2);
    let result=await cust1.save();
    console.log(result);
}

//addCustomer();

const findCustomer=async()=>{
    //here when we check in customers we find that in oders there will be it 
    //so to replace the id with the document then we will use POPULATE

   //let result=await Customer.find({});

   //this gives the document
   let result=await Customer.find({}).populate("orders");
    
    console.log(result[0]);
}

//findCustomer();












// const AddOrder=async()=>{
//     let res=await Order.insertMany([
//         {item:"Samosa",price:20},
//         {item:"Pizza",price:100},
//         {item:"Dosa",price:50},
//     ])
//     console.log(res);
// }

// AddOrder();


const addCust=async()=>{
    newOrder=new Order({
        item:"Bar",price:150
    })


    newCust=new Customer({
        name:"ABdevilliers",
        orders:[newOrder._id],
    });


    
   // newCust.orders.push(newOrder);
    await newOrder.save();
    let result=await newCust.save();
    console.log(result);
};

//addCust();



//DeleteHandling MiddleWare

//it executes before the deletion process
// customerSchema.pre("findOneAndDelete",async()=>{
//     console.log("PRE MIDDLEWARE");
// })

//it executes after the deletion



const delCust=async()=>{
    let data=await Customer.findByIdAndDelete("67945f30c02d12304537cca1");
    console.log("Customer Deleted",data);
} 
delCust();


customerSchema.post("findOneAndDelete",async function(customer){
    //here post will be having all the access of the deleted data]
        console.log("POST MIDDLEWARE");
    if(customer && customer.orders.length){
         const res=await Order.deleteMany({ _id: { $in : customer.orders }});
        console.log("Delete Associated With",res); 
    }

});








// const mongoose = require("mongoose");
// const { Schema } = mongoose;

// main()
//     .then(() => console.log("Connected to MongoDB"))
//     .catch((err) => console.log("Error connecting to MongoDB", err));

// async function main() {
//     await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
// }

// // Order Schema
// const OrderSchema = new Schema({
//     item: String,
//     price: Number,
// });
// const Order = mongoose.model("Order", OrderSchema);

// // Customer Schema
// const customerSchema = new Schema({
//     name: String,
//     orders: [
//         {
//             type: Schema.Types.ObjectId,
//             ref: "Order",
//         },
//     ],
// });

// // Middleware for cascade deletion
// customerSchema.post("findOneAndDelete", async function (doc) {
//     console.log("POST MIDDLEWARE: Cascade Deleting Orders");
//     if (doc && doc.orders.length) {
//         const res = await Order.deleteMany({ _id: { $in: doc.orders } });
//         console.log("Deleted associated orders:", res);
//     }
// });

// const Customer = mongoose.model("Customer", customerSchema);

// // Functions
// const addCustomer = async () => {
//     const order1 = await Order.findOne({ item: "Samosa" });
//     const order2 = await Order.findOne({ item: "Dosa" });

//     const cust1 = new Customer({
//         name: "MS Dholi",
//         orders: [order1._id, order2._id],
//     });

//     const result = await cust1.save();
//     console.log(result);
// };

// const findCustomer = async () => {
//     const result = await Customer.find({}).populate("orders");
//     console.log(result);
// };

// const addCust = async () => {
//     try {
//         const newOrder = new Order({ item: "Tea", price: 150 });
//         const newCust = new Customer({
//             name: "ABdevilliers",
//             orders: [newOrder._id],
//         });

//         await newOrder.save();
//         const result = await newCust.save();
//         console.log("Customer with orders saved:", result);
//     } catch (err) {
//         console.error("Error adding customer:", err);
//     }
// };

// const delCust = async () => {
//     try {
//         const data = await Customer.findByIdAndDelete("67945d1e5a84922c366c4596");
//         console.log("Customer deleted:", data);
//     } catch (err) {
//         console.error("Error deleting customer:", err);
//     }
// };

// // Uncomment these to run:
// // addCustomer();
// // findCustomer();
// // addCust();
//  //delCust();

