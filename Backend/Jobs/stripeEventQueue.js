const {Queue,Worker} = require('bullmq');
const {connection} = require('../Configuration/redis');
const sentry = require('../Configuration/sentry');
const { logger } = require('../utils/logger');
const {handleStripeEvent} = require('../Services/stripeEventType');

//create a stripeEvent queue, in this queue we put the events.
const stripeEventQueue =  new Queue("Stripe Event", {connection}); 
const createQueueScheduler = new Queue("Queue Scheduler", {connection}); // bullmq internally call this.

//adding event to the queue.
const  enQueueStripeEvent = async (event) => {
    await stripeEventQueue.add("Process stripe event", event, {
        attempts: 5, // retry 5 times.
        backoff: {
            type:"exponential", // this add delay 5 seconds or more
            delay: 5000
        },
        jobId:event.id // for idempotency
    });
}
// create a worker that process the job in the background.

const stripeWorker = new Worker("Stripe Event Worker", async (job) => {
    const event = job.data;
    try{
        await handleStripeEvent(event);
        logger.info("stripe event processed successfully",{
            eventId:event.id,
            eventType:event.type
        });
    }
    catch(err){
        sentry.captureException(err);
        logger.error("event Job failed",{
            error:err.message,
            stack:err.stack
        });
        throw err;
    }
}, {connection});

//create dead letter queue for permanently failed jobs.
const deadLetterQueue = new Queue("Dead Letter Queue",{connection});
stripeWorker.on("failed", async(job,error) => {
    if(job.attemptsMade >= job.opts.attempts){
    await deadLetterQueue.add("Failed stripe event", job.data);
    sentry.captureException(error);
    logger.error("Failed JOB",{
        error:error.message,
        stack:error.stack,
        jobId:job.id
    });
}
});

stripeWorker.on("completed", async(job) => {
    logger.info("Job completed successfully", {
        jobId:job.id
    });
})

module.exports = {enQueueStripeEvent}

/*
job.opts.attempts
= how many times the job is allowed to try (the maximum you set when adding the job)

job.attemptsMade
= how many times the job has already tried

queuescheduler ensure that the delay and retry jobs are processed even if the server restart.
Think of QueueScheduler as a background watchman 🧍‍♂️

It:

Watches delayed jobs
Watches retry jobs
Recovers jobs if the server crashes

Without QueueScheduler:

If your app crashes while a job is delayed or retrying → job can get stuck forever

With QueueScheduler:

BullMQ automatically retries jobs

Even after server restart
*/ 