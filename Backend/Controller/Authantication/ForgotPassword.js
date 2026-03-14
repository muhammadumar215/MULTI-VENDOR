const loginModel = require('../../Models/LoginModel');
const forgotPasswordModel = require('../../Models/ForgotPassword');
const crypto = require("crypto");
const emailQueue = require('../../Jobs/emailQueue');
const {logger} = require('../../utils/logger');

const sendResetPasswordLink = async (req,res) => {
    try{
        const {email} = req.body;
        if(!email){
            return res.status(400).json({success:false,message:"Email is required"});
        }
        const userExist = await loginModel.findOne({email:email});
        if(!userExist){
            return res.status(200).json({success:true,message:"If this email exist a reset link will be sent"});
        }

        // add email into the queue.
        await emailQueue.add("sendResetEmail",{
            email:email,
            userId:userExist._id.toString()  // email is send in the background.
        },{
            attempts: 5, // retry 5 times
            backoff:{
                type:"exponential", // wait more each retry
                delay: 2000 // wait 2 second
            },
            jobId:userExist._id.toString() // check the idempotency 
        });

        return res.status(200).json({success:true,message:"If email exists a reset link will be sent"});
    }
    catch(err){
        logger.error("Generating reset password link failed",{
            error:err.message,
            stack:err.stack
        });
        return res.status(500).json({success:false,message:"Sending link failed"});
    }
}

const resetPassword = async (req,res) => {
    try{
        const {newPassword} = req.body;
        const {resetToken} = req.params;
        if(!newPassword || !resetToken){
            return res.status(400).json({success:false,message:"New Password and reset token both are required"});
        }
        const hashedToken = crypto.createHash("sha256").update(resetToken).digest("hex");
        const user = await forgotPasswordModel.findOne({resetPasswordToken: hashedToken, resetPasswordExpireAt: {$gt : Date.now()} });
        if(!user){
            return res.status(404).json({success:false,message:"Invaid or expired token"});
        }

        const userExist = await loginModel.findById(user.user);
        if(!userExist){
            return res.status(400).json({success:false,message:"Un-Authorized User"});
        }
        userExist.password = newPassword;
        await userExist.save();

        //remove token 
        await forgotPasswordModel.deleteOne({user:userExist._id});


        return res.status(200).json({success:true,message:"Password is reset successfully"});
    }
    catch(err){
        logger.error("Reset Password Failed",{
            error:err.message,
            stack:err.stack
        })
        return res.status(500).json({success:false,message:"Reset Password failed"});
    }
}

module.exports = {sendResetPasswordLink , resetPassword};
/*
Never reveal sensitive info in responses, especially for login, signup, or reset password flows.

Always respond with generic success messages.
npm install express-rate-limit 
*/