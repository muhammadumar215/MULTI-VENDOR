const express = require("express");
const Route = express.Router();
const {sellerOrders} = require('../../Controller/Seller/sellerOrdersController');
const verifyAccessToken = require('../../Middlewares/VerifyAccesstoken');
const {isSeller} = require('../../Middlewares/verifyRole');

Route.get('/seller/orders', verifyAccessToken, isSeller, sellerOrders);

module.exports = Route;