const orderModel = require("../Models/OrderModel");
const stripe = require('../Configuration/stripeConfig');
const fixSuccessFullPayment = require('../Helpers/FixSuccessfullPayment');
const fixFailedPayment = require('../Helpers/FixFailedPayment');

const recouncilation = async(req,res) => {
    try{
        const HALF_HOUR_AGO = new Date(Date.now() - 30 * 60 * 1000);
        const stuckOrders = await orderModel.find({
            paymentStatus: "PROCESSING",
            updatedAt: {$lt: HALF_HOUR_AGO}
        }).limit(50);
        if(stuckOrders.length===0){
            return res.status(200).json({success:true,message:"There is no stuck order"});
        }
        for(const order of stuckOrders){
            if(!order.paymentIntentId){
                continue;
            }

            //retrieve orderId
            const paymentIntent = await stripe.paymentIntents.retrieve(order.paymentIntentId);
           switch(paymentIntent.status){
              case "succeeded":
              await fixSuccessFullPayment(order);
              break;

              case "requires_payment_method":
              case "canceled":
              await fixFailedPayment(order)
              break;

              default:
                break;
           }
        }
    }
    catch(err){
        return res.status(500).json({success:false,message:"Recouncilation failed"});

    }
}

module.exports = {recouncilation};