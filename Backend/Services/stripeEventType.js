const {handlePaymentSucceeded,handlePaymentFailed} = require('./PaymentServices');
const {handleFailedTranfer,handlePaidTransfer} = require('./payoutTransferServices');
const handleAccountUpdated = require('../Services/StripeAccount/accountUpdated');
const {logger} = require('../utils/logger');
const sentry = require('@sentry/node');

const handleStripeEvent = async (event) => {
    try{
    switch(event.type){
        case "account.updated":
        await handleAccountUpdated(event)
        break;

        case "payment_intent.succeeded":
        await handlePaymentSucceeded(event)
        break;

        case "payment_intent.payment_failed":
        await handlePaymentFailed(event)
        break;

        case "charge.refunded":
        await handleChargeRefunded(event)
        break;
        
        case "transfer.paid":
        await handlePaidTransfer(event)
        break;

        case "transfer.failed":
        await handleFailedTranfer(event)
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