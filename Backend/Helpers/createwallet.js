const sellerwalletModel = require("../Models/sellerWallet")

const createwalletorGet = async(sellerId,session) => {
    let wallet = await sellerwalletModel.findOne({sellerId:sellerId}).session(session);
    if(!wallet){
       wallet =  await sellerwalletModel.create([{
            sellerId:sellerId,
            pendingBalance:0,
            processingPayoutAmout,
            availableBalance:0,
            totalEarned:0,
            totalPaidOut:0
        }],{session});
    }
    return wallet[0];
}
module.exports = {createwalletorGet};

//When you use "create" with array form, Mongoose returns an array of documents, not a single document.
//We used array because: It works properly inside transactions.