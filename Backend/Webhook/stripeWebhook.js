const stripe = require('../Configuration/stripeConfig');
const {enQueueStripeEvent} = require('../Jobs/stripeEventQueue');
const { logger } = require('../utils/logger');
const sentry = require('@sentry/node');

const stripeWebhook = async(req,res) => {
        const signature = req.headers['stripe-signature'];
        let event;
        try{
            event = stripe.webhooks.constructEvent(
                req.body,
                signature,
                process.env.STRIPE_WEBHOOK_SECRET_KEY
            );
             
        }
    catch(err){
        sentry.captureException(err);
        logger.error("WebHook error",{
            error:err.message,
            stack:err.stack
        });
        return res.status(400).send(`Webhook Error ${err.message}`);
    }
    // response immediately to stripe
    res.status(200).json({received:true});

    try{
    console.log("event received", event.type);
    await enQueueStripeEvent(event);
    }
    catch(err){
        sentry.captureException(err);
       logger.error("Stripe Events Error",{
        error:err.message,
        stack:err.stack
       });
    } 
}

module.exports = {stripeWebhook}