const express = require("express");
const Route = express.Router();
const {getPublicProducts,getPublicProductById,searchPublicProducts} = require('../../Controller/Customer/publicProductController');

Route.get('/public/get-product', getPublicProducts);
Route.get('/public/detailofproduct/:id',getPublicProductById);
Route.get('/public/searchproduct',searchPublicProducts);

module.exports = Route;