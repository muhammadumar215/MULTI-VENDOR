const express = require("express");
const Route = express.Router();
const {isSeller} = require('../../Middlewares/verifyRole');
const verifyAccessToken = require('../../Middlewares/VerifyAccesstoken');
const {createStripeAccount} = require('../../Stripe/CreateAccount');
const {stripeOnBoarding} = require('../../Stripe/stripeOnBoarding');
const {payout} = require('../../Controller/Payment/payoutController');

Route.post('/seller/stripe/createaccount', verifyAccessToken , isSeller , createStripeAccount);
Route.post('/seller/stripe/completeonboarding', verifyAccessToken , isSeller, stripeOnBoarding);
Route.post('/seller/payout/transfer', verifyAccessToken, isSeller, payout);

module.exports = Route;
