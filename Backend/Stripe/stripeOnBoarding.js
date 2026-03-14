const loginModel = require("../Models/LoginModel");
const stripe = require("../Configuration/stripeConfig");
const {logger} = require('../utils/logger');
const sentry = require('../Configuration/sentry');

const stripeOnBoarding = async (req ,res) => {
    try{
        const sellerId = req.user?._id;
        const seller = await loginModel.findById(sellerId);
        if(!seller || !seller.stripeAccountId){
            return res.status(400).json({success:false,message:"This seller is not found or no stripe account"});
        }
        const stripeOnBoarding = stripe.accountLinks.create({
            account: seller.stripeAccountId,
            refresh_url:`${process.env.FRONTEND_URL}/stripe/refresh`, 
            return_url:`${process.env.FRONTEND_URL}/stripe/return`,  
            type:"account_onboarding"
        });
        logger.info("stripe onboarding link created",{
            seller: sellerId
        });
        return res.status(201).json({success:true,url: stripeOnBoarding.url});
    }
    catch(err){
        sentry.captureException(err);
        logger.error("stripe on boarding failed",{
            error:err.message,
            stack:err.stack
        });
    }
}

module.exports = {stripeOnBoarding};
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