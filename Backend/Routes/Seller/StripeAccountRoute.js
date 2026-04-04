const express = require("express");
const Route = express.Router();
const {isSeller} = require('../../Middlewares/verifyRole');
const verifyAccessToken = require('../../Middlewares/VerifyAccesstoken');
const {createStripeAccount} = require('../../Stripe/CreateAccount');
const {RetrieveAccount,getSellerStripeData} = require('../../Stripe/Retrieve')
const {payout} = require('../../Controller/Payment/payoutController');
const {Delete} = require('../../Stripe/test');

Route.post('/seller/stripe/createaccount', verifyAccessToken , isSeller , createStripeAccount);
Route.get('/seller/stripe/retrieveaccout',verifyAccessToken,isSeller,RetrieveAccount);
Route.get('/seller/stripedata',verifyAccessToken,isSeller,getSellerStripeData);
Route.post('/seller/payout/transfer', verifyAccessToken, isSeller, payout);
Route.post("/seller/stripe/inactive", verifyAccessToken , isSeller , Delete);
module.exports = Route;
