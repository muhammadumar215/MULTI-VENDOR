const express = require("express");
const Route = express.Router();
const {createOrder,getSingleCustomerAllOrders, getSingleOrder} = require('../../Controller/Customer/orderController');
const verifyAccessToken = require('../../Middlewares/VerifyAccesstoken');
const {isCustomer} = require('../../Middlewares/verifyRole');

//order Routes
Route.post('/customer/createorder', verifyAccessToken ,isCustomer, createOrder);
Route.get('/customer/getallorders', verifyAccessToken,isCustomer,getSingleCustomerAllOrders)
Route.get('/customer/getsingleorder', verifyAccessToken, isCustomer,getSingleOrder )

module.exports = Route;