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
        if(sellerExist.stripeAccountId){
            return res.status(400).json({success:false,message:"Your stripe account is created already"});
        }

        const account = stripe.accounts.create({
            type:"express",
            country:"italy",
            email:sellerExist.email,
            capabilities:{             // this enable feature on seller account.
                card_payments:{required:true},   // the seller is allowed to accept card payments from customer.
                transfers:{required:true}   // the seller is allowed to accept payouts or transfer to their back accounts.
            },
            metadata:{
                sellerId: sellerExist._id.toString()
            }
        });
        logger.info("Accout created", {
            seller: sellerExist._id,
            account:account.id
        });  
         
        // save account id to database
        sellerExist.stripeAccountId = account.id;
        sellerExist.accountStatus = "ONBOARDING";
        await sellerExist.save();
        return res.status(201).json({success:true,message:"Your account is created"});
    }
    catch(err){
        sentry.captureException(err);
        logger.error("Create stripe account failed",{
            error:err.message,
            stack:err.stack
        });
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