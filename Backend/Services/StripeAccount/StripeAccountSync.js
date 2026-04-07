const loginModel = require('../../Models/LoginModel');
const {logger} = require('../../utils/logger');
const sentry = require('../../Configuration/sentry');


const StripeAccountSync = async (account) => {
    try{
    const accountId = account.id; //get the account id
    const sellerId = account.metadata?.sellerId;
    
    let accountStatus;
    if(account.charges_enabled && account.payouts_enabled){
        accountStatus = "ACTIVE";
    }
    else if(account.requirements?.disabled_reason){
        if(account.requirements?.disabled_reason?.startsWith("rejected")){
        accountStatus = "REJECTED";
        }
        else{
            accountStatus = "RESTRICTED"
        }
    }
    else if((account.requirements?.past_due || []).length > 0){
        accountStatus = "RESTRICTED";
    }
    else if((account.requirements?.currently_due || []).length > 0){
        accountStatus = "INCOMPLETE";
    }
    else{
        accountStatus = "ONBOARDING"
    }
   
    const update =  await loginModel.findOneAndUpdate({
        _id:sellerId,
        $or:[
            {accountStatus: {$ne: accountStatus}},
            {payoutsEnabled: {$ne: account.payouts_enabled}},
            {chargesEnabled: {$ne: account.charges_enabled}}
        ]
    },{
        accountStatus:accountStatus,
        stripeOnBoardingCompleted: account.charges_enabled && account.payouts_enabled,
        payoutsEnabled:account.payouts_enabled,
        chargesEnabled:account.charges_enabled,
        stripeRequirements:{
            currentlyDue:account.requirements?.currently_due || [],
            eventuallyDue:account.requirements?.eventually_due || [],
            pastDue: account.requirements?.past_due || [],
            disabledReason: account.requirements?.disabled_reason
        },
        stripeIssues:(account.requirements?.errors || []).map(err => ({
            code:err.code,
            reason:err.reason,
            requirement:err.requirement
        })) || []
    },{new:true})

    if(!update){
        logger.info("Seller is not find or No changes detected update skiped",{
            sellerId:sellerId,
            accountStatus:accountStatus,
            payoutsEnabled:account.payouts_enabled,
            chargesEnabled:account.charges_enabled
        })
    }

    logger.info("STRIPE ACCOUNT UPDATED",{
        sellerId: sellerId,
        accountStatus:accountStatus
    });

    return update;
}
 catch(err){
    sentry.captureException(err);
    logger.error("Account updated failed", {
        error:err.message,
        stack:err.stack
    });
 }
}

module.exports = StripeAccountSync;

