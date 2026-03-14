const mongoose = require("mongoose");

const refundLogsSchema = mongoose.Schema({
    refundStripeId:{
        type: String,
    },
    customerId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    orderId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Order",
        required:true
    },
    eventType:{
        type:String,
    },
    status:{
        type:String,
        enum:["CREATED","SUCCESS","FAILED"],
        required:true
    },
    payload:{
        type:mongoose.Schema.Types.Mixed,
    },
    message:{
        type:String
    }
},{timestamps:true});
refundLogsSchema.index({OrderId: 1, refundStripeId: 1},{unique:true});

const refundLogsModel = mongoose.model("RefundLogs" , refundLogsSchema);
module.exports = refundLogsModel;