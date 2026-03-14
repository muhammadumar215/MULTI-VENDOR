const express = require("express");
const Route = express.Router();
const {DashboardSummary} = require('../../Controller/Seller/SellerDashboardController');
const verifyAccessToken = require('../../Middlewares/VerifyAccesstoken');
const {isSeller} = require('../../Middlewares/verifyRole');

Route.get('/seller/dashboard/summary', verifyAccessToken, isSeller, DashboardSummary);

module.exports = Route;