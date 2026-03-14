const mongoose = require("mongoose");

const orderSchema = mongoose.Schema({
    customer:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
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
                type: mongoose.Schema.Types.ObjectId,
                ref:"Product",
                required:true
            },
            quantity:{
                type:Number,
                required:true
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
    ],
    totalPrice:{
        type:Number,
        required:true
    },
    orderStatus:{
        type:String,
        enum:["PENDING", "PROCESSING", "DELIVERED", "COMPLETED", "CANCELLED"],
        required:true,
        default: "PENDING"
    },
    orderCancelledAt:{
        type:Date
    },
    paymentStatus:{
        type:String,
        enum:["PENDING", "PROCESSING" ,"PAID", "CANCELLED" , "REFUNDED", "FAILED"],
        required: true,
        default: "PENDING"
    },
    paymentIntentId:{
        type:String
    },
    paymentAttempts:{
        type:Number,
        default:0
    },
    refundStatus:{
        type:String,
        enum:["NONE","PENDING","PROCESSING","SUCCESS","FAILED"],
        default:"NONE"
    },
    refundError:{
        type:String
    },
    refundRequestedAt:{
        type:Date
    },
    refundCompletedAt:{
        type:Date
    },
    refundAttempts:{
        type:Number,
        default:0
    }

},{timestamps:true});

orderSchema.index({ customer: 1, createdAt: -1 });
orderSchema.index({ paymentStatus: 1 });
orderSchema.index({ refundStatus: 1 });
orderSchema.index({ paymentIntentId: 1 });

const orderModel = mongoose.model("Order", orderSchema);
module.exports = orderModel;
