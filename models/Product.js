const mongoose =require("mongoose");

const ProductSchema = new mongoose.Schema({
    name:{
         type:String, 
         required:true
        },
        category:{
            type:String,
            required:true
        },
        price:Number
},{timestamps:true})

const Product=mongoose.model("Product",ProductSchema);
module.exports=Product;