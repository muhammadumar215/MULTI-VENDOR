const payoutModel = require('../../Models/PayoutModel');
const walletModel = require('../../Models/sellerWallet');
const {logger} = require('../../utils/logger');
const sentry = require('../../Configuration/sentry');

const payoutSummaryAndHistory = async (req,res) => {
    try{
        const sellerId = req.user?._id;

        const page = req.params.page || 1;
        const limit = req.params.limit || 10;
        const skip = (page-1) * limit;

        const sellerWallet = await walletModel.findOne({sellerId});

        if(!sellerWallet){
            return res.status(404).json({success:false,message:"This seller has no wallet exist"});
        }
        const lastSellerPayout = await payoutModel.findOne({sellerId: sellerId, status: "PAID"}).sort({paidAt:-1});

       const payoutHistory = await payoutModel.find({sellerId}).skip(skip).limit(limit); //later we select the fields that we need.

       return res.status(200).json({success:true, data:{
        totalPaidOut: sellerWallet.totalPaidOut,
        lastPaidOut: lastSellerPayout.amount,
        totalProcessingPaidOut: sellerWallet.processingPayoutAmount,
        payoutHistory: payoutHistory
       }});
    }
    catch(err){
        logger.error("Payout Summary And History failed",{
            error:err.message,
            stack:err.stack
        });
        sentry.captureException(err);
        return res.status(500).json({success:false,message:"Payout Summary And History failed"});
    }
}

module.exports = {payoutSummaryAndHistory};