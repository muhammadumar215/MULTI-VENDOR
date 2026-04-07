const loginModel = require("../Models/LoginModel");
const stripe = require('../Configuration/stripeConfig');
const Delete = async (req,res) => {
    try{
        const sellerId = req.user._id;
        const sellerExist = await loginModel.findById(sellerId);
      if(sellerExist.stripeAccountId){
            await stripe.accounts.del(sellerExist.stripeAccountId);  
            sellerExist.stripeAccountId = null;
            sellerExist.accountStatus = "NOT CONNECTED";
            await sellerExist.save();
            console.log("i am running");
            return res.status(200).json({success:true,message:"This seller stripe account is deleted"})
    }
        return res.status(200).json({success:true,message:"seller has not stripe account id"})
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false,message:"Deleting seller account on stripe is failed"});
    }
}

module.exports = {Delete}