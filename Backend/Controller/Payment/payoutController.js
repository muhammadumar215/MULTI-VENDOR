const mongoose = require('mongoose');
const sellerwalletModel = require('../../Models/sellerWallet');
const payoutModel = require("../../Models/PayoutModel");
const payoutQueue = require('../../Jobs/PayoutQueue');


const payout = async(req,res) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try{
        const seller = req.user;
        if(seller.role !== "seller"){
            return res.status(403).json({success:false,message:"UN-AUTHORIZED"});
        }
        const sellerId = seller._id;
        const wallet = await sellerwalletModel.findOneAndUpdate({
            sellerId:sellerId,
            withdrawnInProgress:false,
            availableBalance:{$gt: 0}
        },{
            withdrawnInProgress:true //lock the database, ensure only one payout at a time.
        },{new: true, session});

        if(!wallet){
            return res.status(404).json({success:false,message:"No withdrawn balance or payout is in progress"});
        }
        const amount = wallet.availableBalance;
        //create payout record
        const payout = await payoutModel.create([{
            sellerId:sellerId,
            walletId: wallet._id,
            amount: amount,
            status:"PROCESSING"
        }],{session});

        //zero balance lock 
        wallet.availableBalance = 0;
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
        return res.status(200).json({success:true,message:"Payout requested is created"});
    }
    catch(err){
        await session.abortTransaction();
        console.log(err);
        return res.status(500).json({success:false,message:"Payout failed"});
    }
    finally{
        session.endSession();
    }
}

module.exports = {payout};