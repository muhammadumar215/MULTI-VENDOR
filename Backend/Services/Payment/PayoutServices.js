const payoutModel = require('../../Models/PayoutModel');
const {logger} = require("../../utils/logger");
const sentry = require('../../Configuration/sentry');

const handlePayoutPaid = async (event) => {
    try{
    const payout = event.data.object;
    const {payoutId, sellerId} = payout.metadata;

    if(payout.status !== "paid") return;
    if (!payoutId || !sellerId) return;

    const update = await payoutModel.findOneAndUpdate({
        _id: payoutId,
        sellerId: sellerId,
        status: "TRANSFERRED"
    },{
        status:"PAID",
        paidAt: Date.now()
    },{new: true});

   if(!update){
    logger.warn("Stripe payout.paid webhook: payout not found in DB", {
        payoutId: payoutId,
        sellerId: sellerId,
        stripePayoutId: payout.id,
        statusExpected: "TRANSFERRED"
    });
    return;
}
    logger.info(`Payout marked as PAID`, {
        payoutId: payoutId,
        sellerId: sellerId,
        stripePayoutId: payout.id
    });
 }
   catch(err){
    logger.info(`Webhook handlePayoutPaid failed`, {
        err: err.message,
        stack: err.stack
    });
    sentry.captureException(err);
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
        status: "TRANSFERRED"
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