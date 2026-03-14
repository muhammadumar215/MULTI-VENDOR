const {logger} = require("../../utils/logger");

const UpgradeSellerRole = async(req,res) => {
    try{
        const seller = req.user;
        if(seller.role.includes("seller")){
            return res.status(400).josn({success:false,message:"User is already seller"});
        }
        seller.role.push("seller");
        await seller.save();
        return res.status(200).json({success:false,message:"User role is updated"});
    }
    catch(err){
        logger.error("upgrade seller role failed",{
            error:err.message,
            stack:err.stack
        });
         return res.status(500).json({success:false,Message:"User Login Failed, Internal Server Error"})
    }
}

module.exports = {UpgradeSellerRole}
