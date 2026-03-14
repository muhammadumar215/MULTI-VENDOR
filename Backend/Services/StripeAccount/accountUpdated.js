const loginModel = require('../../Models/LoginModel');
const {logger} = require('../../utils/logger');
const sentry = require('../../Configuration/sentry');


const handleAccountUpdated = async (event) => {
    try{
    const account = event.data.object;
    const sellerId = account.metadata?.sellerId;
    let accountStatus = "ONBOARDING";
    if(account.charges_enabled && account.payouts_enabled){
        accountStatus = "ACTIVE";
    }
    else if(account.disabled_reason.startsWith("rejected")){
        accountStatus = "REJECTED";
    }
    else{
        accountStatus = "RESTRICTED";
    }
    await findOneAndUpdate({
        stripeAccountId:account.id
    },{
        accountStatus:accountStatus,
        stripeOnBoardingCompleted: account.charges_enabled && account.payouts_enabled? true : false,
        payoutEnabled:account.payouts_enabled,
        charges_enabled:account.charges_enabled,
        stripeDisableReason:account.disabled_reason || null,
        stripeRequirements:{
            currentlyDue:account.requirements?.currently_due || [],
            pastDue: account.requirements?.past_due || []
        },
        stripeIssues:account.requirements?.errors.map(err => ({
            code:err.code,
            reason:err.reason
        })) || []
    })
}
 catch(err){
    sentry.captureException(err);
    logger.error("Account updated failed", {
        error:err.message,
        stack:err.stack
    });
 }
}

module.exports = handleAccountUpdated;
/*
Stripe can send account.updated when:

info is missing ❌
documents are rejected ❌
review is pending ❌
only charges enabled ❌
only payouts enabled ❌

{
  "id": "acct_123",
  "charges_enabled": true,
  "payouts_enabled": false,
  "requirements": {
    "currently_due": ["external_account"]
  }
}

account.requirements
Example:

{
  "currently_due": ["external_account", "individual.verification.document"],
  "eventually_due": [],
  "past_due": ["individual.verification.document"],
  "errors": [
    {
      "code": "verification_document_missing",
      "reason": "Missing government ID"
    }
  ]
}

requirements.past_due  =>	Seller didn’t complete onboarding
requirements.pending_verification => 	Stripe still reviewing
rejected.fraud => 	⚠ serious (often permanent)
rejected.other => 	Manual review failed
listed => 	Account blocked

requirements.currently_due.includes("external_account")
ID missing
requirements.currently_due.includes("individual.verification.document")
Name / DOB mismatch
requirements.currently_due.includes("individual.verification.additional_document")
*/