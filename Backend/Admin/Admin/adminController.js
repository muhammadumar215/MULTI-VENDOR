const orderModel = require('../Models/OrderModel');
const finalizeCommissionForOrder = require('../Services/finalizeCommission');
const {logger} = require('../../utils/logger');
const sentry = require('../../Configuration/sentry'); 


const updateOrderStatus = async (req,res) => {
    try{
        const admin = req.user;
        if(admin.role !== "admin"){
            return res.status(403).json({success:false,message:"Un-Authorized for this request"});
        }
        const {orderId,updateStatus} = req.body;
        const orderExist = await orderModel.findOne({_id:orderId});
        if(!orderExist){
            return res.status(404).json({success:false,message:"This order is not exist"});
        }
        const allowedOrders = ["PENDING,PROCESSING,DELIVERED,COMPLETED"];
        if(!allowedOrders.includes(updateStatus)){
            return res.status(400).json({sucess:false,message:"This order status is not allowed"});
        }
        const oldStatus = orderExist.orderStatus;
        orderExist.orderStatus = updateStatus;
        await orderExist.save(); 
        if(oldStatus !== "DELIVERED" && updateStatus === "DELIVERED"){
        await finalizeCommissionForOrder(orderExist);
        return res.status(200).json({success:true,message:"Commission status is changed and money is transfer to the wallet"});
        }
        
        return res.status(200).json({success:false,message:"Order status is changes"})
    }
    catch(err){
        sentry.captureException(err);
        logger.error("Update order status Failed", {
            error:err.message,
            stack:err.stack
        });
        return res.status(500).json({success:false,message:"updateOrderStatus is failed"});
    }
}

module.exports = {updateOrderStatus};