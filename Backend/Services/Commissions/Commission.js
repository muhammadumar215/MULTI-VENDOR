const commissionModel = require('../../Models/CommissionModel');
const {createwalletorGet} = require('../../Helpers/createwallet');
const mongoose = require("mongoose");
const { logger } = require('../../utils/logger');
const sentry = require('../../Configuration/sentry');
 

const calculateCommission = async(order) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    const COMMISSION_RATE = 0.10;
    try{
    // Map store value in key value pairs.
    const sellerMap = new Map();
    for(const item of order.products){
        const sellerId = item.seller.toString();
        const amount = Number(item.price) * (item.quantity);

        // it prevents undefined 
        if(!sellerMap.has(sellerId)){
            sellerMap.set(sellerId,0);
        }

        sellerMap.set(sellerId, sellerMap.get(sellerId) + amount);
    };
    //array destructuring
    for(const [sellerId, grossAmount] of sellerMap.entries()){
        const commission = grossAmount * COMMISSION_RATE;
        const netAmount = grossAmount - commission;
        //save in database
        await commissionModel.create([{
            orderId:order._id,
            sellerId: sellerId,
            grossAmount:grossAmount,
            commissionRate:COMMISSION_RATE,
            commissionAmount:commission,
            netAmount:netAmount,
            status:"PENDING"
        }],{session});
        const wallet = await createwalletorGet(sellerId,session);
        wallet.pendingBalance += netAmount;
        await wallet.save({session});
    }
    await session.commitTransaction();
}
catch(err){
    await session.abortTransaction();
    sentry.captureException(err);
    logger.error("Calculating commission and updating wallet balance failed",{
        error:err.message,
        stack:err.stack
    })
    throw err;
}
finally{
    await session.endSession();
}
}

module.exports = calculateCommission;

//Why .toString()?
//Sometimes seller is ObjectId (MongoDB)
//Map works better with strings