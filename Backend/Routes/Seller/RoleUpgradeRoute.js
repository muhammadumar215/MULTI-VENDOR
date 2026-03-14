const express = require("express");
const Route = express.Router();
const {UpgradeSellerRole} = require('../../Controller/Seller/SellerRoleUpgrade');
const {isCustomer} = require('../../Middlewares/verifyRole');
const VerifyAccesstoken = require('../../Middlewares/VerifyAccesstoken');

Route.post('/seller/roleUpgrade',VerifyAccesstoken ,isCustomer, UpgradeSellerRole);

module.exports = Route;