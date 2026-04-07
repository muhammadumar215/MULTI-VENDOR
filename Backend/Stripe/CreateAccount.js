const stripe = require("../Configuration/stripeConfig");
const loginModel = require("../Models/LoginModel");
const {logger} = require('../utils/logger');
const sentry = require('../Configuration/sentry');


const createStripeAccount = async (req , res) => {
    try{
        const sellerId = req.user._id;
        const sellerExist = await loginModel.findById(sellerId);
        if(!sellerExist){
            return res.status(404).json({success:false,message:"This seller is not register"});
        }

        if(!sellerExist.stripeAccountId){
            const account = await stripe.accounts.create({
                type:"express",
                country:"IT",
                email:sellerExist.email,
            capabilities:{             // this enable feature on seller account.
                card_payments:{requested:true},   // the seller is allowed to accept card payments from customer.
                transfers:{requested:true}   // the seller is allowed to accept payouts or transfer to their back accounts.
            },
            metadata:{
                sellerId: sellerExist._id.toString()
            }
        });

        logger.info("Stripe Account created", {
            seller: sellerExist._id,
            account:account.id
        });

        // save account id to database
        sellerExist.stripeAccountId = account.id;
        sellerExist.accountStatus = "ONBOARDING";
        await sellerExist.save();
    }  

    //check the stripe account id 
    if(!sellerExist.stripeAccountId){
        return res.status(404).json({success:false,message:"Seller StripeId is not exist"});
    }

    const stripeOnBoarding = await stripe.accountLinks.create({
            account: sellerExist.stripeAccountId,
            refresh_url:`${process.env.FRONTEND_URL}/seller/stripe/refresh`, 
            return_url:`${process.env.FRONTEND_URL}/seller/stripe/return`,  
            type:"account_onboarding"
        });
        logger.info("stripe onboarding link created",{
            seller: sellerId
        });
        return res.status(201).json({success:true,url: stripeOnBoarding.url});
    }
    catch(err){
        sentry.captureException(err);
        logger.error("Creating stripe account or OnBoarding failed",{
            error:err.message,
            stack:err.stack
        });
        return res.status(500).json({success:false,message:"Creating stripe account or onboarding link failed"});
    }
}

module.exports = {createStripeAccount};

/*
Seller’s legal country.
This decides:
Currency
Bank format
What KYC documents Stripe will ask.


stripe has 3 types of connected account for marketplaces.
standard, express and custom.
Seller creates and controls their own full Stripe account. Seller logs in to Stripe dashboard directly. You (the platform) have very little control.

Stripe hosts the onboarding and dashboard UI. Seller fills bank details and KYC on a Stripe page. You control payouts timing and money flow.
Seller gets a simple Stripe-hosted dashboard (not full Stripe).

You build all onboarding forms yourself. Seller never sees Stripe UI. You collect and send all KYC data to Stripe via API.

Maximum control, maximum responsibility.
 */

/*
“Stripe, please give me a form link so the seller can enter bank details, ID, tax info.”
account_onboarding = show the full onboarding/KYC form:

name, address, ID, bank account, tax info

(There is another type called account_update used later if seller wants to edit details.)

After the seller finishes the form successfully, Stripe sends them back to this URL.

On this page you usually show:
“Setup completed. You can now receive payouts.”

Important: this does not mean verification is finished, only that the form was submitted.

If the seller opens the link and: closes it or it expires
Stripe will redirect the seller to this URL.
*/

/* 
What “requested” means

👉 You are telling Stripe:

“I want this account to be able to accept payments and receive payouts”*/