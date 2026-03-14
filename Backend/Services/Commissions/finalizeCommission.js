const commissionModel = require('../../Models/CommissionModel');
const walletModel = require('../../Models/sellerWallet');
const mongoose = require('mongoose');
const sentry = require('../../Configuration/sentry');
const {logger} = require('../../utils/logger');

const finalizeCommissionForOrder = async(order) => {
    const session =await mongoose.startSession();
    session.startTransaction()
    try{
        //find all the pending commissions for this order
        const commissions = await commissionModel.find({
            orderId:order._id,
            status:"PENDING"
        }).session(session);

        if(commissions.length === 0){
            await session.commitTransaction();
            logger.info("This order has no commissions",{
                orderId: order._id
            });
            return;
        }
        //for each commission mark earned and update the seller wallet;
        for(const commission of commissions){
            //mark commission as earned
            commission.status = "EARNED";
            commission.earnedAt = new Date();
            await commission.save({session});

            // move money in sellerWallet
            await walletModel.findOneAndUpdate({
                sellerId: commission.sellerId
            },{
                $inc:{
                    pendingBalance: -commission.netAmount,
                    availableBalance: commission.netAmount
                }
            },{session});
        }
        await session.commitTransaction();
        // add the logger
        logger.info("Commissions are earned seller wallet are update",{
            order:order._id,
        });
    }
    catch(err){
        await session.abortTransaction();
        sentry.captureException(err);
        logger.error("Finalize commission failed",{
            error:err.message,
            stack:err.stack
        });
        throw err;
    }
    finally{
        await session.endSession();
    }
}

module.exports = finalizeCommissionForOrder