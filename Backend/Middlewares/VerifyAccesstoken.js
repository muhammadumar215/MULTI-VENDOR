const jwt = require("jsonwebtoken");
const loginModel = require('../Models/LoginModel');

const VerifyAccessToken = async (req,res,next) => {
    const accessToken = req.headers.authorization?.split(" ")[1];
    if(!accessToken){
        return res.status(401).json({success:false,Message:"Invalid Request, No Access Token"});
    }
    try{
    const decoded = jwt.verify(accessToken,process.env.ACCESS_TOKEN_SECRET_KEY); // it gives use string id, to known who is making the request
    const user = await loginModel.findById({_id:decoded.id}).select("-password");
    if(!user){
        return res.status(404).json({success:false,Message:"This user is not exist"});
    }
    req.user = user;
    next();
}
   catch(err){
    if(err.name === "TokenExpiredError"){
        return res.status(401).json({success:false,Message:"Access Token is expired"});
    }
    if(err.name === "JsonWebTokenError"){
        return res.status(401).json({success:false,Message:"Invalid Access Token"});
    }
    return res.status(500).json({success:false,Message:"Internal server error"});
   }
}

module.exports = VerifyAccessToken;