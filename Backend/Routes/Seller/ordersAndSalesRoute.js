const express = require("express");
const Route = express.Router();
const {sellerOrders} = require('../../Controller/Seller/sellerOrdersController');
const {sellerCalculatingSales} = require('../../Controller/Seller/SellerSalesController');
const verifyAccessToken = require('../../Middlewares/VerifyAccesstoken');
const {isSeller} = require('../../Middlewares/verifyRole');

Route.get('/seller/orders', verifyAccessToken, isSeller, sellerOrders);
Route.get('/seller/sales',verifyAccessToken,isSeller,sellerCalculatingSales);
module.exports = Route;