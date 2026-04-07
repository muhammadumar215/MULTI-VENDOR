const express = require('express');
const Route = express.Router();
const {stripeWebhook} = require('../../Webhook/stripeWebhook'); 


Route.post('/stripe-webhook', express.raw({type:'application/json'}), stripeWebhook);

module.exports = Route;