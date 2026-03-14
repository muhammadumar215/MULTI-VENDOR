const {Queue, Worker} = require('bullmq');
const {connection} = require('../Configuration/redis');
const {generateResetPasswordToken} = require('../Services/ForgotPassword/ForgotPasswords');
const forgotPasswordModel = require('../Models/ForgotPassword');
const { sendRESETPasswordEmail } = require('./nodemailer');


// create a email queue, where jobs(tasks) are added.
const emailQueue = new Queue("emailQueue", {connection}); // connection, tells bullmq which redis server to use.

//create a dead letter queue, where dead queue are added
const deadLetterQueue = new Queue("deadLetterQueue", {connection});

// worker to process jobs.
const worker = new Worker("emailQueue", async (job) => {
    const {email,userId} = job.data;
    const {resetToken,hashedToken,resetPasswordExpireAt } =  generateResetPasswordToken();
    await forgotPasswordModel.findOneAndUpdate(
        {user:userId},
        {
            resetPasswordToken: hashedToken,
            resetPasswordExpireAt: resetPasswordExpireAt
        },
        {upsert: true, new:true}
    );
    const url = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;
    try{
    await sendRESETPasswordEmail(email,url);
    }
    catch(err){
        throw err;
    }
    
},{connection});

// worker is a machine that process the job. on is a event listner like failed, completed, active and stalled.
worker.on("failed", async (job,err) => {
   await  deadLetterQueue.add("deadLetterQueue",{ // reliability
        jobId: job.id,
        data:job.data,
        reason:err.message
    });
})

module.exports = emailQueue;

/*
Redis is a fast in-memory database.
Think of it as a super-fast notebook where your app can store temporary data (like jobs, tokens, cache).
Unlike normal database, it’s very fast, but usually not for permanent storage.
BullMQ is a queue system built on top of Redis. 
Redis is on your computer, you don’t need anything extra (new IORedis() works).

If Redis is on another server (like a cloud server), you need:

const connection = new IORedis({
    host: '123.45.67.89', // Redis server IP
    port: 6379,            // default Redis port
    password: 'mypassword' // if Redis is password-protected
});
What is jobId in BullMQ?

Every job in BullMQ has an ID

By default, BullMQ auto-generates a random ID

Without jobId

User clicks reset 5 times

5 jobs added

5 emails sent ❌

But you can control it
With jobId = userId

First request → job added ✅

Second request → job with same ID already exists

BullMQ rejects or replaces the job ❌➡️✅

Result → ONLY ONE EMAIL

✅ This is called job deduplication

jobId = “only one job per user”

upsert: true → if the user record doesn’t exist, create it (not usually needed if user exists).

new: true → returns the updated document.*/