const mongoose = require("mongoose");

const paymentLogsSchema = mongoose.Schema({
    stripeEventId:{
        type:String,
        required:true,
        unique:true
    },
    customerId:{
        type:mongoose.Schema.Types.ObjectId,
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
        required:true
    },
    payload:{
        type:mongoose.Schema.Types.Mixed,
    },
    status:{
        type:String,
        enum:["SUCCESS","FAILED"],
        required:true
    },
    receivedAt:{
        type:Date,
        default:Date.now
    }
});
paymentLogsSchema.index({stripeEventId: 1, eventType: 1}); // check if existing log is same or not, idempotency check
const paymentLogsModel = mongoose.model("PaymentLogs", paymentLogsSchema);
module.exports = paymentLogsModel;

