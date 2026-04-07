const {handlePaymentSucceeded,handlePaymentFailed} = require('./Payment/PaymentServices');
const {handlePayoutPaid,handlePayoutfailed} = require("./Payment/PayoutServices");
const {handleAccountUpdated} = require('../Services/StripeAccount/accountUpdated');
const {handleCapabilityUpdated} = require('../Services/StripeAccount/CapabilityUpdated');
const {logger} = require('../utils/logger');
const sentry = require('@sentry/node');

const handleStripeEvent = async (event) => {
    try{
    switch(event.type){
        case "account.updated":
        await handleAccountUpdated(event)
        break;

        case "capability.updated":
        await handleCapabilityUpdated(event); 
        break;

        case "payout.failed":
        await handlePayoutfailed(event);
        break;

        case "payout.paid":
        await handlePayoutPaid(event);
        break;


        case "payment_intent.succeeded":
        await handlePaymentSucceeded(event)
        break;

        case "payment_intent.payment_failed":
        await handlePaymentFailed(event)
        break;


        default:
        logger.info("Un-Handled stripe event type",{
            eventType:event.type,
            eventId: event.id
        });
        break;
    }
}
   catch(err){
    sentry.captureException(err);
    logger.error("Handle stripe event failed", {
        error:err.message,
        stack:err.stack
    });
   }
}

module.exports = {handleStripeEvent};