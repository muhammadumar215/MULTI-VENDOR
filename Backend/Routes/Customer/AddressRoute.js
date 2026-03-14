const express = require("express");
const Route = express.Router();
const {isCustomer} = require('../../Middlewares/verifyRole');
const verifyAccessToken = require('../../Middlewares/VerifyAccesstoken');
const {createAddress,changeDefaultAddress,getDefaultAddress} = require('../../Controller/Customer/AddressController');

Route.post('/customer/createaddress', verifyAccessToken, isCustomer, createAddress);
Route.post('/customer/changedefaultaddress', verifyAccessToken, isCustomer,changeDefaultAddress);
Route.get('/customer/defaultaddress', verifyAccessToken, isCustomer, getDefaultAddress);

module.exports = Route;
