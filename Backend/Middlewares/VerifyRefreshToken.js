const jwt = require("jsonwebtoken");
const loginModel = require("../Models/LoginModel");

const verifyRefreshToken = async (req,res,next) => {
    const refreshToken = req.cookies.refreshToken;
    if(!refreshToken){
        return res.status(401).json({success:false,Message:"Invalid Request, No Refresh Token Provided"});
    }
    try{
        const decoded = jwt.verify(refreshToken,process.env.REFRESH_TOKEN_SECRET_KEY);
        const user = await loginModel.findOne({_id:decoded.id}).select("-password");
        if(!user){
            return res.status(404).json({success:false,Message:"This user is not exist"});
        }
        req.user = user; // full user object
        next();
    }
    catch(err){
        console.log(err);
        if(err.name === "TokenExpiredError"){
            return res.status(401).json({success:false,Message:"Refresh Token is expired"});
        }
        if(err.name === "JsonWebTokenError"){
            return res.status(401).json({success:false,Message:"Invalid Refresh Token"});
        }
        else{
            return res.status(500).json({success:false,Message:"Internal server error"});
        }
    }
}

module.exports = verifyRefreshToken;