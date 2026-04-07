const mongoose = require("mongoose");

const payoutSchema = mongoose.Schema({
    sellerId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    walletId:{ // which wallet balance this payout came from
        type:mongoose.Schema.Types.ObjectId,
        ref:"SellerWellet",
        required:true
    },
    amount:{
        type:Number,
        required:true
    },
    stripeTransferId:{
        type:String
    },
    status:{
        type:String,
        enum:["PENDING", "PROCESSING", "TRANSFERRED", "PAID", "FAILED"],
        default: "PENDING"
    },
    message:{
        type:String
    },
    requestedAt:{
        type:Date
    },
    paidAt:{
        type:Date
    },
    failedAt:{
        type:Date
    }
},{timestamps:true});

payoutSchema.index({sellerId:1, status:1});

const payoutModel = mongoose.model("Payout", payoutSchema);
module.exports = payoutModel;