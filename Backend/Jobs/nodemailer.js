const nodemailer = require("nodemailer");

const transport = nodemailer.createTransport({
    service:"gmail",
    auth:{
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendRESETPasswordEmail = async (email, url) => {
    await transport.sendMail({
        from: process.env.EMAIL_USER,
        to:email,
        subject:`Reset Your Password`,
        text:`Reset your password using this link ${url}.\n This link expire after 5 minutes`
    })
}

module.exports = {sendRESETPasswordEmail};