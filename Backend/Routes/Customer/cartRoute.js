const express = require("express");
const Route = express.Router();
const {addToCart,getCart,updateCart, removeProduct} = require('../../Controller/Customer/CartController');
const verifyAccessToken = require('../../Middlewares/VerifyAccesstoken');
const {isCustomer} = require('../../Middlewares/verifyRole');

//CartRoutes
Route.post('/customer/add-to-cart', verifyAccessToken,isCustomer,addToCart);
Route.get('/customer/cart', verifyAccessToken,isCustomer,getCart);
Route.put('/customer/updatecart', verifyAccessToken,isCustomer,updateCart);
Route.delete('/customer/remove-product', verifyAccessToken, isCustomer, removeProduct)


module.exports = Route;