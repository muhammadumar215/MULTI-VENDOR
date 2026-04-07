const rateLimit = require("express-rate-limit");
const {ipKeyGenerator} = require("express-rate-limit");

const resetPasswordLimit = rateLimit({
    windowMs: 10 * 60 * 1000,
    max: 3,
    message:{
        success: false,
        message: "Your limit is over, please try again later"
    },
    skipSuccessfulRequests:false,
    skip: (req) => req.user.role === "admin", 
    standardHeaders:true, // return rate limit information in headers.
    legacyHeaders:false,
    keyGenerator: (req,res) => { // Limit per email if provided, otherwise to IP
        if(req.body.email){
            return req.body.email;
        }
        return ipKeyGenerator(req ,res);
    }
})

module.exports = {resetPasswordLimit};
/*
 Example headers you get in response:

RateLimit-Limit: 3
RateLimit-Remaining: 2
RateLimit-Reset: 1680000000
What is limiter?

limiter is just a middleware function created by express-rate-limit.

It controls how many requests a user can send to your server in a specific time.
*/