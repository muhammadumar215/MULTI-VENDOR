const {validationResult} = require("express-validator");

const ValidateRequest = (req,res,next) => {
    const validationError = validationResult(req);
    if(!validationError.isEmpty()){
        console.log("i am calling");
        return res.status(400).json({success:false,message:validationError.array()[0].msg})
    }
    next();
};

module.exports = ValidateRequest;