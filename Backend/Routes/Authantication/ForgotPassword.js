const express = require("express");
const Route = express.Router();
const {sendResetPasswordLink, resetPassword} = require('../../Controller/Authantication/ForgotPassword');
const {resetPasswordLimit} = require('../../Services/RateLimit.js/rateLimit');

Route.post('/auth/resetpasswordlink', resetPasswordLimit ,sendResetPasswordLink);
Route.post('/auth/forgotpassword', resetPassword);

module.exports = Route;