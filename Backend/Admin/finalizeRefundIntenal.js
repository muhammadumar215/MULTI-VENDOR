const mongoose  = require('mongoose');
const orderModel = require('../Models/OrderModel');
const productsModel = require('../Models/productModel');

const finalizeRefundInternal = async (orderId) => {
        const order = await orderModel.findOne({
            _id:orderId,
            refundStatus:"Processing"
        });
        if(!order) return;
        const session = await mongoose.startSession();
        session.startTransaction();
    try{
        //update the stock
        for(const item of order.products){
            await productsModel.findOneAndUpdate({
                _id:item.productId,
                "variants.color": item.variant.color,
                "variants.size:":item.variant.size
            },{
                $inc:{
                    "variant.$.stock": Number(item.quantity),
                    sold: -Number(item.quantity)
                }
            },{session});
        }
        order.orderStatus = "Cancelled";
        order.paymentStatus = "Refunded";
        order.refundStatus = "Success"
        order.refundCompletedAt = new Date();
        await order.save({session});
        await session.commitTransaction();
    }
    catch(err){
        session.abortTransaction();
        order.refundStatus = "Failed";
        await order.save();
    }
    finally{
        session.endSession();
    }
}

module.exports = {finalizeRefundInternal}

/* 
This function is idempotent
🔒 Safe to call again
🔒 No money logic
What reconciliation means (simple)

A background job that finds refunds stuck in PROCESSING
and safely fixes them.
*/

