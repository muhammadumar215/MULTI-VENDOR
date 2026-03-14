const orderModel = require("../Models/OrderModel");
const stripe = require('../Configuration/stripeConfig');
const refundLogsModel = require("../Models/RefundLogs");

const refundRecouncilation = async(req,res) => {
    try{
       const TEN_MINUTES_AGO = new Date(Date.now() - 10 * 60 * 1000);

       const stuckRefundsOrders = await orderModel.find({
        paymentStatus: "PAID",
        orderStatus:"PROCESSING",
        refundStatus:{$in:["PENDING,PROCESSING"]},
        updatedAt:{$lt:TEN_MINUTES_AGO}
       });

       if(stuckRefundsOrders.length === 0){
        return res.status(200).json({success:false,message:"There is no stuck order"});
       }

       for(const refundOrders of stuckRefundsOrders){
        //find the latest refund log of this order
        const refundLog = await refundLogsModel.findOne({orderId:refundOrders._id}).sort({createdAt: -1});
        if(!refundLog?.refundStripeId){
            await orderModel.updateOne({
                _id:refundOrders._id
            },{
                refundStatus:"FAILED",
                refundError:"Refund is not found in stripe"
            });
        }
        const stripeRefund = await stripe.refunds.retrieve(refundLog.refundStripeId);
        if(stripeRefund.status === "succeeded"){
            continue; // stripe handles it
        }
        if(stripeRefund.status === "canceled" || stripeRefund.status === "failed"){
             await orderModel.updateOne({
                _id:refundOrders._id
            },{
                refundStatus:"FAILED",
                refundError:stripeRefund.failure_reason
            });
        }
        await refundLogsModel.create({
          refundStripeId: stripeRefund.id,
          orderId: order._id,
          customerId: order.customer,
          eventType: "refund.reconciled_failed",
          status: "FAILED",
          payload: stripeRefund
        });
        }
          return res.status(200).json({success: true,message: "Refund reconciliation completed"});
    }
    catch(err){
        console.error(err);
        return res.status(500).json({success: false,message: "Refund reconciliation failed"});
  }
}

module.exports = {refundRecouncilation};

/*Stripe is the source of truth.
Your DB can crash, Stripe never lies.

Payment =>	paymentIntentId => Identify the payment
Refund =>	refundStripeId	=> Identify the refund

Reconciliation = ask Stripe using that ID*/