const {logger} = require('../../utils/logger');
const sentry = require('../../Configuration/sentry');
const StripeAccountSync = require('./StripeAccountSync');


const handleAccountUpdated = async (event) => {
    try{
    const account = event.data.object;
    await StripeAccountSync(account);
}
 catch(err){
    sentry.captureException(err);
    logger.error("Account updated failed", {
        error:err.message,
        stack:err.stack
    });
 }
}

module.exports = {handleAccountUpdated};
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