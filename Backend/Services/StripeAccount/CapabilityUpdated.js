const {logger} = require('../../utils/logger');
const sentry = require('../../Configuration/sentry');
const StripeAccountSync = require('./StripeAccountSync');


const handleCapabilityUpdated = async (event) => {
    try{
    const capability = event.data.object;
    const accoutId = event.account;
 
    //only care about these two capabilites
    if(capability.id === "card_payments" || capability.id === "transfers"){
        await StripeAccountSync(capability);
    }

}
 catch(err){
    sentry.captureException(err);
    logger.error("Capability updated failed", {
        error:err.message,
        stack:err.stack
    });
 }
}

module.exports = {handleCapabilityUpdated};
/*
This is actually more reliable than account.updated for knowing if a seller can accept payments.
When Stripe enables card_payments or transfers on a seller account, it fires capability.updated — sometimes before account.updated fires.*/