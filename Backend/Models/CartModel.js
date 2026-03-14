const mongoose = require("mongoose");

const cartSchema = mongoose.Schema({
    customer:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        unique:true, // one cart per user
        required:true
    },
    totalPrice:{
        type:Number,
        required:true
    },
    products:[
        {
        seller:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        },
        productId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Product",
            required:true
        },
        quantity:{
            type:Number,
            required: true,
            default: 1
        },
        variant:{
            color:String,
            size:String
        },
        price:{
            type:Number,
            required:true
        }
    }
    ]
}, {timestamps:true});

const cartModel = mongoose.model("Cart", cartSchema);
module.exports = cartModel;

// In a cart we have multiple products and different products have different quantity;