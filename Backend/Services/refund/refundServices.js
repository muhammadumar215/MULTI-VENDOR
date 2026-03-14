const orderModel = require("../../Models/OrderModel");
const refundLogsModel = require("../../Models/RefundLogs");

const handleChargeRefunded = async(event) => {
    const refund = event.data.object;
    const {customerId,orderId} = refund.metadata;
    if(!customerId || !orderId) return;

    // Hard idempotency check and lock the system;
    const order = await orderModel.findOneAndUpdate({
        _id:orderId,
        customer:customerId,
        paymentStatus: "PAID",
        refundStatus: "PENDING"
    },
    {
        refundStatus: "PROCESSING"
    },{new:true});
    if(!order) return;
        const session = await mongoose.startSession();
        session.startTransaction();
        try{
            // update the stock
            for(const item of order.products){
                await productModel.findOneAndUpdate({
                    _id:item.productId,
                    "variants.color":item.variant.color,
                    "variants.size":item.variant.size
                },{ $inc:{
                    "variants.$.stock": Number(item.quantity),
                     sold: -Number(item.quantity)
                }},{session});
            }

        // update order and payment Status
        order.paymentStatus = "REFUNDED",
        order.refundStatus = "SUCCESS";
        order.orderStatus = "CANCELLED",
        order.refundCompletedAt = new Date();
        await order.save({session});
        await session.commitTransaction();
        //update the refundLogs
         await refundLogsModel.create({
            refundStripeId: refund.id,
            orderId:order._id,
            customerId:order.customer,
            payload:refund,
            eventType:"charge.refunded",
            status:"SUCCESS"
        });
        }
        catch(err){
            await session.abortTransaction();
            //update the refund Logs
            await refundLogsModel.create({
            refundStripeId: refund.id,
            orderId:order._id,
            customerId:order.customer,
            payload:refund,
            eventType:"charge.refunded",
            status:"FAILED",
            message:err.message
        });
        }
        finally{
            await session.endSession();
        }
    }
 module.exports = {handleChargeRefunded}