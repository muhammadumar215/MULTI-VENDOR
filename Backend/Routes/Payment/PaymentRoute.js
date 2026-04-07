const express = require('express');
const Route = express.Router();
const {createPaymentIntent} = require('../../Controller/Payment/paymentController');
const {stripeWebhook} = require('../../Webhook/stripeWebhook'); 
const {isCustomer} = require('../../Middlewares/verifyRole');
const VerifyAccessToken = require('../../Middlewares/VerifyAccesstoken');

Route.post('/create-payment-intent', VerifyAccessToken, isCustomer, createPaymentIntent);


module.exports = Route;