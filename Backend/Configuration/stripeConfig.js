const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY,{
    maxNetworkRetries: 3 // auto retry on network errors
});

module.exports = stripe
