const loginModel = require("../Models/LoginModel");
const sentry = require('../Configuration/sentry');
const {logger} = require("../utils/logger");
const stripe = require("../Configuration/stripeConfig");
const StripeAccountSync = require("../Services/StripeAccount/StripeAccountSync");
const walletModel = require('../Models/sellerWallet'); 

const RetrieveAccount = async (req,res) => {
    try{
        const sellerId = req.user?._id;
        const sellerExist = await loginModel.findById(sellerId);
        if(!sellerExist){
            return res.status(404).json({success:false,message:"This seller is not exist"})
        }
        if(!sellerExist.stripeAccountId){
            return res.status(400).json({success:false,message:"Your stripe account id is not created"})   
        }
        const account = await stripe.accounts.retrieve(sellerExist.stripeAccountId);
        const updatedSeller = await StripeAccountSync(account);
        return res.status(200).json({success:true,  seller: {
        accountStatus: updatedSeller.accountStatus,
        payoutsEnabled: updatedSeller.payoutsEnabled,
        chargesEnabled: updatedSeller.chargesEnabled,
        stripeRequirements: updatedSeller.stripeRequirements,
        stripeIssues: updatedSeller.stripeIssues,
      },})
    }
    catch(err){
        sentry.captureException(err);
        logger.error("Retrieving Stripe Account Data is failed", {
            error:err.message,
            stack:err.stack
        })
    }
}

const getSellerStripeData = async (req,res) => {
    try{
        const sellerId = req.user?._id;
        const sellerExist = await loginModel.findById(sellerId).select("accountStatus chargesEnabled payoutsEnabled stripeRequirements stripeIssues stripeOnBoardingCompleted");
        if(!sellerExist){
            return res.status(404).json({success:false,message:"This seller is not exist"})
        }

        const wallet = await walletModel.findOne({sellerId});
        const walletData = {
            availabeBalance:wallet?.availableBalance || 0,
            pendingBalance: wallet?.pendingBalance || 0,
            totalEarning: wallet?.totalEarned || 0 
        }
        
        return res.status(200).json({success:true,
            data:{
                account: sellerExist,
                wallet:walletData
            }
        })
    }
    catch(err){
         sentry.captureException(err);
        logger.error("Retrieving Stripe Account Data is failed", {
            error:err.message,
            stack:err.stack
        })
    }
}
module.exports = {RetrieveAccount,getSellerStripeData};