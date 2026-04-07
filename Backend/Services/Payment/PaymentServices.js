const orderModel = require('../../Models/OrderModel');
const productModel = require('../../Models/productModel');
const cartModel = require('../../Models/CartModel');
const mongoose = require("mongoose");
const paymentLogsModel = require('../../Models/PaymentLogs');
const calculateCommission = require('../Commissions/Commission');
const sentry = require('../../Configuration/sentry');
const { logger } = require('../../utils/logger');

const handlePaymentSucceeded = async(event) => {
    const paymentIntent = event.data.object;
    const {orderId,customerId} = paymentIntent.metadata;
    if(!orderId || !customerId) return;
    //Hard idempotency check and lock the system;
    const order = await orderModel.findOneAndUpdate({
        _id:orderId,
        customer:customerId,
        paymentStatus:{$ne: "PAID"}
    },
    {
        paymentStatus:"PROCESSING"
    },{new:true});
    //if(!order) return;
    const session = await mongoose.startSession();
    session.startTransaction();
    try{
        if(order){
        // update the stock
        for(const item of order.products){
            await productModel.findOneAndUpdate({
                _id:item.productId,
                "variants.color":item.variant.color,
                "variants.size":item.variant.size
            },{ $inc:{
                "variants.$.stock": -Number(item.quantity),
                 sold: Number(item.quantity)
            }},{session});
        }
    // clear cart 
    await cartModel.findOneAndUpdate({customer:customerId},
        {
            $set:{
                products: [],
                totalPrice: 0
            }
    },{session});
    // update order and payment Status
    order.paymentStatus = "PAID",
    order.orderStatus = "PROCESSING",
    await order.save({session});

    //update the paymentLogs
    await paymentLogsModel.create([{
        stripeEventId: event.id,
        customerId:customerId,
        orderId:orderId,
        eventType:"payment_intent.succeeded",
        status:"SUCCESS",
        payload:paymentIntent
    }],{session});
    
    await session.commitTransaction();
    // call the commission handler
    await calculateCommission(order);
}
    else{
        const order = await orderModel.findById(orderId);
        const commissionExist = await commissionModel.findOne({orderId:order._id});
        if(!commissionExist){
            await calculateCommission(order);
        } 
    }
    }
    catch(err){
        await session.abortTransaction();
        await paymentLogsModel.create({
        stripeEventId: event.id,
        customerId:customerId,
        orderId:orderId,
        eventType:"payment_intent.succeeded",
        status:"FAILED",
        payload:paymentIntent
    });
    logger.error("payment intent succeeded failed",{
        error:err.message,
        stack:err.stack
    });
    sentry.captureException(err);
    throw err;
    }
    finally{
        await session.endSession();
    }
}

const handlePaymentFailed = async(event) => {
    const paymentIntent = event.data.object;
    const {orderId,customerId} = paymentIntent.metadata;
    if(!orderId || !customerId) return;
    // Hard idempotency check 
    const order = await orderModel.findOneAndUpdate({
        _id:orderId,
        customer:customerId,
        paymentStatus:{$in:["PROCESSING", "PENDING"]}
    },{
        paymentStatus:"FAILED"
    },{new:true});
    if(!order) return;
    //update the paymentLogs
    await paymentLogsModel.create({
        stripeEventId: event.id,
        customerId:customerId,
        orderId:orderId,
        eventType:"payment_intent.payment_failed",
        status:"FAILED",
        payload:paymentIntent
    });
    sentry.captureException(err);
    logger.error("Payment Intent Failed",{
        orderId:orderId,
        paymentIntent: paymentIntent.id
    });

}

module.exports = {handlePaymentSucceeded,handlePaymentFailed};