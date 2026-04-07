const mongoose = require("mongoose");

const sellerwalletSchema = mongoose.Schema({
    sellerId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        unique:true,
        required:true
    },
    pendingBalance:{ // money is earned but not safe yet like refund window is not closed.
        type:Number,
        required:true
    },
    availableBalance:{ // total available balance now before paid out.
        type:Number
    },
    processingPayoutAmount:{
        type:Number
    },
    totalEarned:{ // total earning life time
        type:Number,
    },
    totalPaidOut:{ // How much money platform already sent to seller
        type:Number,
    },
    withdrawnInProgess:{
        type:Boolean,
        default:false
    }

},{timestamps:true});

const sellerwalletModel = mongoose.model("SellerWallet", sellerwalletSchema);
module.exports = sellerwalletModel

// seller wallet is a balance sheet to findout how much this seller has pending balace and payout balance and how much it earn.