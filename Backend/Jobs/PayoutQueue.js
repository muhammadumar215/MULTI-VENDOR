const {Queue,Worker , QueueScheduler} = require("bullmq");
const {connection} = require('../Configuration/redis');
const sentry = require('../Configuration/sentry');
const {logger} = require('../utils/logger');
const payoutModel = require('../Models/PayoutModel');
const stripe = require('../Configuration/stripeConfig');

// This is the payoutQueue we put payout in this queue.
const payoutQueue = new Queue("PayoutQueue", {connection});

// This is dead letter queue we put the failed jobs in this queue.
const deadLetterQueue = new Queue("Dead Letter Queue", {connection});

//This is the QueueScheduler class, bullmq internally run this, This ensures delayed / retryable jobs run properly.
//new QueueScheduler("PayoutQueue", {connection});

const woker = new Worker("PayoutQueue", async (job) => {
    const {payoutId} = job.data;

    const payout = await payoutModel.findById(payoutId).populate('sellerId');
    
    if(!payout){
        throw new Error("This payout is not exist");
    }

    try{
    const sellerAccountId = payout.sellerId.stripeAccountId;

    //create transfer
    const transfer = await stripe.transfers.create({
        amount:Math.round(payout.amount*100),
        currency:"usd",
        destination: sellerAccountId
    });

    payout.status = "PAID";
    payout.stripeTransferId = transfer.id;
    await payout.save();
    }
    catch(err){
        payout.status = 'FAILED';
        await payout.save();

        //here we restore the balance.


        sentry.captureException(err);

        logger.error("Stire Transfer Payout Failed",{
            error:err.message,
            stack:err.stack
        });

        throw err; //Without throw err, the queue thinks the job succeeded and retry won’t happen.
    }
},{connection});

  // put failed job into the dead letter queue.
  woker.on("failed", async (job,err) => {
    await deadLetterQueue.add("DeadJob", {
        jobId: job.id,
        data: job.data,
        message:  err.message
    })
  });



    

module.exports = payoutQueue;