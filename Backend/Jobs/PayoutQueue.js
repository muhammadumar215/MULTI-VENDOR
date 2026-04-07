const {Queue,Worker} = require("bullmq");
const {connection} = require('../Configuration/redis');
const sentry = require('../Configuration/sentry');
const {logger} = require('../utils/logger');
const payoutModel = require('../Models/PayoutModel');
const stripe = require('../Configuration/stripeConfig');
const sellerWalletModel = require('../Models/sellerWallet');

// This is the payoutQueue we put payout in this queue.
const payoutQueue = new Queue("PayoutQueue", {connection});

// This is dead letter queue we put the failed jobs in this queue.
const deadLetterQueue = new Queue("Dead Letter Queue", {connection});


const woker = new Worker("PayoutQueue", async (job) => {
    const {payoutId} = job.data;

    const payout = await payoutModel.findById(payoutId).populate('sellerId');
    const wallet = await sellerWalletModel.findById(payout.walletId);

    if(!payout || !wallet){
        throw new Error("This payout is not exist or your wallet is not exist");
    }

    try{
    const sellerAccountId = payout.sellerId.stripeAccountId;

    //create transfer
    const transfer = await stripe.transfers.create({
        amount:Math.round(payout.amount * 100),
        currency:"usd",
        destination: sellerAccountId,
        metadata:{
            payoutId: payoutId.toString(),
            sellerId: payout.sellerId.toString()
        }
    },
    {idempotencyKey: payoutId.toString()} // hard idempotency check
);  
    payout.status = "TRANSFERRED";
    payout.stripeTransferId = transfer.id;
    await payout.save();
    
    wallet.withdrawnInProgress = false;
    await wallet.save();

    }

    catch(err){
        try{
            if(payout.status === "PROCESSING"){
                wallet.availableBalance += payout.amount;
                wallet.processingPayoutAmount -= payout.amount;
                wallet.withdrawnInProgress = false;
                await wallet.save();
                
                payout.status = 'FAILED';
                payout.failedAt = Date.now();
                await payout.save();
    }
}

    catch(rollbackErr){
           // If rollback fails, log and alert
        logger.error("Rollback Failed for Payout", {
            payoutId: payoutId.toString(),
            error: rollbackErr.message,
            stack: rollbackErr.stack
        });
        sentry.captureException(rollbackErr);
    }

    sentry.captureException(err);

    logger.error("Stire Transfer Payout Failed",{
        error:err.message,
        stack:err.stack
    });
        
        throw err; //Without throw err, the queue thinks the job succeeded and retry won’t happen.
}},{connection});

  // put failed job into the dead letter queue.
  woker.on("failed", async (job,err) => {
    if(job.attemptsMade >= job.opts.attempts){
    await deadLetterQueue.add("DeadJob", {
        jobId: job.id,
        data: job.data,
        message:  err.message
    })
    logger.error("Failed Payout Job",{
        jobId:job.id,
        error:err.message,
        stack:err.stack
    });
    sentry.captureException(err);
}
  });

  woker.on("completed", async (job) => {
    logger.info("Payout Job Completed Successfully",{
        jobId:job.id
    })
  })


    

module.exports = payoutQueue;