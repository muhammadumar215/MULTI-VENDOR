const mongoose = require('mongoose');
const sellerwalletModel = require('../../Models/sellerWallet');
const payoutModel = require("../../Models/PayoutModel");
const payoutQueue = require('../../Jobs/PayoutQueue');
const {logger} = require('../../utils/logger');
const sentry = require('../../Configuration/sentry');

const payout = async(req,res) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try{
        const seller = req.user;
        if(seller.role !== "seller" || !seller.payoutsEnabled){
            return res.status(403).json({success:false,message:"UN-AUTHORIZED, Payouts are not enabled"});
        }
        const sellerId = seller._id;
        const wallet = await sellerwalletModel.findOneAndUpdate({
            sellerId:sellerId,
            withdrawnInProgress:false,
            availableBalance:{$gt: 1}
        },{
            withdrawnInProgress:true //lock the database, ensure only one payout at a time.
        },{new: true, session});

        if(!wallet){
            return res.status(404).json({success:false,message:"No withdrawn balance or payout is in progress"});
        }
        const amount = wallet.availableBalance;

        if(amount < 1){
            return res.status(400).json({success:false,message:"Minimum payout is one dollar"});
        }
        //create payout record
        const payout = await payoutModel.create([{
            sellerId:sellerId,
            walletId: wallet._id,
            amount: amount,
            status:"PROCESSING",
            requestedAt: Date.now()   
        }],{session});

        //zero balance lock 
        wallet.availableBalance -= amount;
        wallet.processingPayoutAmount += amount;
        await wallet.save({session});

        await session.commitTransaction();

        //add payout in the queue.
        await payoutQueue.add("PayoutTransfer", {
            payoutId: payout[0]._id.toString() //Always convert _id to string when passing through a queue.
        },{
            attempts:5, // maximum 5 times to retry.
            backoff:{
                type:"exponential",
                delay: 2000 
            },
            jobId: payout[0]._id.toString() // check the idempotency
        }
    )
        logger.info("Payout Request is successfully created",{
            sellerId:sellerId
        })
        return res.status(200).json({success:true,message:"Payout requested is created"});
    }
    catch(err){
        await session.abortTransaction();
        logger.error("Seller Payoout Controller Failed",{
            error:err.message,
            stack:err.stack
        });
        sentry.captureException(err);
        return res.status(500).json({success:false,message:"Payout failed"});
    }
    finally{
        session.endSession();
    }
}

module.exports = {payout};