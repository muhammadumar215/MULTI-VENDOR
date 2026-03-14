const {body} = require("express-validator");


const RegistrationValidation = [
    body("username")
        .notEmpty().withMessage("UserName is required")
        .isString().withMessage("Username must be text")
        .isLength({min: 3, max: 20})
        .withMessage("Username must be 3 to 15 characters long"),

    body("email")
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Invalid Email Format")
        .normalizeEmail(),

    body("password")
        .notEmpty().withMessage("Password is required")
        .isStrongPassword({
            minLength: 8,
            minLowercase: 1,
            minNumbers: 1,
            minUppercase:1,
            minSymbols: 1
        })
        .withMessage("Password must be at least 8 characters long including uppercase,lowercase,numbers and speical symbols"),

];

const LoginValidation = [
    body("email")
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Invalid Email format")
        .normalizeEmail(),

    body("password")
        .notEmpty()
        .withMessage("Password is required")

];

module.exports = {RegistrationValidation,LoginValidation}

//User enters: "  Nadeem.AsLam+test@gmail.COM  "
//normalizeEmail → "nadeem.aslam@gmail.com"
