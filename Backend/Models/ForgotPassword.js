const mongoose = require("mongoose");

const ForgotPasswordSchema = mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    resetPasswordToken:{
        type:String,
        required:true
    },
    resetPasswordExpireAt:{ //use this field to track expiration.
        type:Date,
        required:true
    }
},{timestamps:true});

ForgotPasswordSchema.index({resetPasswordExpireAt:1},{expireAfterSeconds: 0}); // this is ttl means time to live.

const forgotPasswordModel = mongoose.model("ForgotPassword", ForgotPasswordSchema);
module.exports = forgotPasswordModel;


// 1 here is just a way to tell MongoDB the index is in ascending order.

//1 → ascending (from oldest to newest)

//-1 → descending (from newest to oldest)

//For TTL (expireAfterSeconds) indexes, ascending 1 is standard, because MongoDB checks documents from oldest resetPasswordExpireAt to newest to see which ones expired.