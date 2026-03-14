const loginModel = require("../../Models/LoginModel");
const bcrypt = require("bcryptjs")
const {generateAccessToken,generateRefreshToken} = require('../../Helpers/Token');
const {logger} = require('../../utils/logger');

const Registration = async (req,res) => {
    try{
    const {username,email,password} = req.body;
    if(!username || !email || !password){
        return res.status(400).json({success:false,message:"All fields are the required"});
    }
    const emailExist = await loginModel.findOne({email:email});
    if(emailExist){
        return res.status(400).json({success:false,message:"This email is already registerd"});
    }
    const RegisterUser = await loginModel.create({
        username:username,
        email:email,
        password:password,
    });
    RegisterUser.password = undefined;
    const accessToken = generateAccessToken(RegisterUser._id);
    const refreshToken = generateRefreshToken(RegisterUser._id);
    res.cookie("refreshToken", refreshToken,{
        httpOnly: true,
        secure:process.env.NODE_ENV === "production",
        sameSite:"strict",
        maxAge: 7 * 24 * 60 * 60 * 1000
    });
    return res.status(201).json({success:true,user:RegisterUser,accessToken});
}

catch(err){
    logger.error("Registration Failed", {
        error:err.message,
        stack:err.stack
    });
    return res.status(500).json({success:false,message:"User Registration Failed, Internal Server Error"})
    }
}

const Login = async(req,res) => {
    try{
        const {email,password} = req.body;
        if(!email || !password){
            return res.status(400).json({success:false,message:"All the fields are required"});
        }
        const user = await loginModel.findOne({email:email}).select("+password");
        if(!user){
            return res.status(401).json({success:false,message:"Invalid Email or Password"})
        }
        const verifyPassword = await bcrypt.compare(password,user.password);
        if(!verifyPassword){
            return res.status(401).json({success:false,message:"Invalid Email or Password"});
        }
        const accessToken = generateAccessToken(user._id);
        const refreshToken = generateRefreshToken(user._id)
        res.cookie("refreshToken", refreshToken,{
            httpOnly:true,
            secure:process.env.NODE_ENV==="production",
            sameSite:"strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        user.password = undefined;
        return res.status(200).json({user, accessToken});
    }
    catch(err){
        logger.error("Login Failed", {
            error:err.message,
            stack:err.stack
        });
        return res.status(500).json({success:false,message:"User Login Failed, Internal Server Error"})
    }
}


const refreshToken = async (req,res) => {
    try{
        const accessToken = generateAccessToken(req.user?._id);
        return res.status(200).json({success:true, accessToken});
    }
    catch(err){
        logger.error("Refresh Token Failed",{
            error:err.message,
            stack:err.stack
        })
        return res.status(500).json({success:false,message:"Getting Access Token failed"});
    }
}


const getCurrntUser = async (req ,res) => {
    try{
        const userId = req.user?._id;
        const user = await loginModel.findOne({_id:userId});
        if(!user){
            return res.status(404).json({success:false,message:"User is not exist"});
        }
        user.password = undefined;
        return res.status(200).json({success:true,user});
    }
    catch(err){

    }
} 

const Logout = async(req,res) => {
    try{
        res.clearCookie('refreshToken', {
            httpOnly:true,
            secure:process.env.NODE_ENV === "production",
            sameSite:"strict" 
        });
        return res.status(200).json({success:true,message:"LogOut successfully"});
    }
    catch(err){
        logger.error("Logout Failed", {
            error:err.message,
            stack:err.stack
        })
        return res.status(500).json({success:false,message:"Logout failed"});
    }
}

module.exports = {Registration,Login,Logout, refreshToken , getCurrntUser};