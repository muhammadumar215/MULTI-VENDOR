const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

const generateAccessToken = (userId) => {
    return jwt.sign(
        {id:userId}, // payload
        process.env.ACCESS_TOKEN_SECRET_KEY,
        {expiresIn: "15m"}
    )
}

const generateRefreshToken = (userId) => {
    return jwt.sign(
        {id:userId}, //payload
        process.env.REFRESH_TOKEN_SECRET_KEY,
        {expiresIn:"7d"}
    )
}

module.exports = {generateAccessToken,generateRefreshToken};