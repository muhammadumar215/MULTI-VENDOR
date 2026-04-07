const express = require("express");
const Route = express.Router();
const {isSeller} = require('../../Middlewares/verifyRole');
const verifyAccessToken = require('../../Middlewares/VerifyAccesstoken');
const {payout} = require('../../Controller/Payout/payoutController');
const {payoutSummaryAndHistory} = require('../../Controller/Payout/PayoutSummary');



Route.get('/seller/payout/history',verifyAccessToken,isSeller,payoutSummaryAndHistory);
Route.post('/seller/payout/transfer', verifyAccessToken, isSeller, payout);

module.exports = Route;
