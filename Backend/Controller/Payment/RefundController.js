const stripe = require('../../Configuration/stripeConfig');
const orderModel = require("../../Models/OrderModel");
const refundLogsModel = require('../../Models/RefundLogs');

const refund = async(req,res) => {
    try{
        const admin = req.user;
        if(!admin || admin.role !== "admin"){
            return res.status(403).json({success:false,message:"Only admin allow to approve refunds"});
        }
        const {orderId} = req.body; 
        if(!orderId){
            return res.status(404).json({success:false,message:"This order is not exist"});
        }
        
        const order = await orderModel.findOneAndUpdate({
            _id: orderId,
            paymentStatus: "PAID",
            orderStatus: "PROCESSING",
            refundStatus: "NONE"
        },{
            refundStatus:"PENDING", // LOCK THE SYSTEM
            refundRequestedAt: new Date()
        });
        if(!order){
            return res.status(400).json({success:false,message:"order not eligible for refund"});
        }
        // call stripe with idempotency key
        const refund = await stripe.refunds.create({
            payment_intent:order.paymentIntentId
        },{
            idempotencyKey: `refund ${order._id}`
        });
        //UPDATE THE REFUND LOGS 
        await refundLogsModel.create({
            refundStripeId: refund.id,
            orderId:order._id,
            customerId:order.customer,
            eventType: "refund.created",
            status:"SUCCESS",
            payload:refund
        })
        return res.status(200).json({success:true,message:"refund is initated successfully"});
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false,message:"Refund initated failed"});
    }
} 