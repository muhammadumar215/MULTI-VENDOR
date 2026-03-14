const crypto = require("crypto");


const generateResetPasswordToken = () => {
    const resetToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto.createHash("sha256").update(resetToken).digest("hex"); 
    const resetPasswordExpireAt = Date.now() + 10 * 60 * 1000;
    return {resetToken, hashedToken, resetPasswordExpireAt};
}

module.exports = {generateResetPasswordToken};

/*crypto is a built-in Node.js library
It is used for:
=> hashing
=> encryption
=> generating random secure values. Hex = base-16 encoding 0-9 a-f
Service does not touch DB

Pure business logic

Easy to test
in database we store the hased the token not the random bytes
crypto.randomeBytes(32) give us raw binary data not in readable form */