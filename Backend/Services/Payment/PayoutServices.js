const payoutModel = require('../../Models/PayoutModel');
const walletModle = require('../../Models/sellerWallet');
const {logger} = require("../../utils/logger");
const sentry = require('../../Configuration/sentry');
const mongoose = require('mongoose');

const handlePayoutPaid = async (event) => {

    const payout = event.data.object;
    const {payoutId, sellerId} = payout.metadata;

    if(payout.status !== "paid") return;
    if (!payoutId || !sellerId) return;

    const session = await mongoose.startSession();
    session.startTransaction();
    try{
    const updatePayout = await payoutModel.findOneAndUpdate({
        _id: payoutId,
        sellerId: sellerId,
        status: {$in:["TRANSFERRED","PROCESSING"]}
    },{
        status:"PAID",
        paidAt: Date.now()
    },{new: true, session});

    if(!updatePayout){
        logger.warn("Stripe payout.paid webhook: payout not found in DB", {
            payoutId: payoutId,
            sellerId: sellerId,
            stripePayoutId: payout.id,
            statusExpected: "TRANSFERRED"
    })};

    const updateWallet = await walletModle.findOneAndUpdate({
        sellerId: sellerId
    },{
        $inc: {
        payoutProcessingAmount: -Number(payout.amount/100),
        totalPaidOut: Number(amount/100)
        }
    },{new: true,session});


    if(!updateWallet){
    logger.warn("Stripe payout.paid webhook: seller wallet not found in DB", {
        payoutId: payoutId,
        sellerId: sellerId,
        stripePayoutId: payout.id,
    });
    return;
}
   await session.commitTransaction();
    logger.info(`Payout marked as PAID`, {
        payoutId: payoutId,
        sellerId: sellerId,
        stripePayoutId: payout.id
    });
 }
   catch(err){
    await session.abortTransaction();
    logger.info(`Webhook handlePayoutPaid failed`, {
        err: err.message,
        stack: err.stack
    });
    sentry.captureException(err);
   }
   finally{
    session.endSession();
   }
}

const handlePayoutfailed = async (event) => {
    try{
    const payout = event.data.object;
    const {payoutId, sellerId} = payout.metadata;

    if(payout.status !== "failed") return;
    if (!payoutId || !sellerId) return;

    const update = await payoutModel.findOneAndUpdate({
        _id: payoutId,
        sellerId: sellerId,
        status: {$in: ["TRANSFERRED", "PROCESSING"]}
    },{
        status:"FAILED",
        failedAt: Date.now()
    },{new: true});

   if(!update){
    logger.warn("Stripe payout.failed webhook: payout not found in DB", {
        payoutId: payoutId,
        sellerId: sellerId,
        stripePayoutId: payout.id,
        statusExpected: "TRANSFERRED"
    });
    return;
}
    // here we send email to admin
    
    logger.info(`Payout marked as Failed`, {
        payoutId: payoutId,
        sellerId: sellerId,
        stripePayoutId: payout.id
    });
 }
   catch(err){
    logger.info(`Webhook handlePayoutfailed is failed`, {
        err: err.message,
        stack: err.stack
    });
    sentry.captureException(err);
   }
}


module.exports = {handlePayoutPaid,handlePayoutfailed};

/*{
  "id": "evt_123",
  "type": "payout.paid",
  "data": {
    "object": {
      "id": "po_abc123",        // payout ID (VERY IMPORTANT)
      "amount": 10000,
      "currency": "usd",
      "arrival_date": 1712200000,
      "status": "paid"
    }
  }
}*/