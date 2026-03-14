const { logger } = require('../../utils/logger');
const sentry = require('../../Configuration/sentry');
const stripe = require('../../Configuration/stripeConfig');
const orderModel = require('../../Models/OrderModel');


const createPaymentIntent = async(req,res) => {
    try{
        const customerId = req.user?._id;
        const {orderId} = req.body;
        if(!orderId){
            return res.status(400).json({success:false,message:"Order Id is required"});
        }
        const order = await orderModel.findById(orderId);
        if(!order){
            return res.status(404).json({success:false,message:"This order is not exist"});
        }
        if(order.customer.toString() !== customerId.toString()){
            return res.status(403).json({success:false,message:"Un-Authorized Order"});
        }
        if(order.paymentStatus !== "Pending"){
            return res.status(400).json({success:false,message:"Order not payable"});
        }
        const totalPrice = order.totalPrice;
        if(order.paymentIntentId){
            const intent = await stripe.paymentIntents.retrieve(order.paymentIntentId);

            //info log
            logger.info("Reusing existing payment intent",{
                order:orderId,
                paymentIntentId:intent.id
            });

            return res.status(200).json({success:true,clientSecret:intent.client_secret});
        }
        const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(totalPrice*100),
            currency: "usd",
            payment_method_types: ["card"],
            metadata:{
                orderId: order._id.toString(),
                customerId: customerId.toString()
            }
        },{
            idempotencyKey: `Payment_${order._id}` // for idempotecny checking
        });
        order.paymentIntentId = paymentIntent.id;

        logger.info("PaymentIntentCreated", {
            orderId:orderId,
            paymentIntentId:paymentIntent.id
        });

        await order.save();
        return res.status(200).json({success:true,clientSecret:paymentIntent.client_secret});
    }
    catch(err){
        sentry.captureException(err);
        logger.error("Creating PaymentIntent Failed",{
            error:err.message,
            stack:err.stack
        });
        return res.status(500).json({success:false,message:"Create Payment Intent failed"});
    }
}

module.exports = {createPaymentIntent};

//Idempotency protects external APIs from duplicate side effects. Idempotency key prevents duplicate actions when the same request is sent multiple times.
//Even if I send this request 100 times, treat it as ONE.