const express = require("express");
const Route = express.Router();
const {addProduct,getAllProducts,getActiveProduct,getOneProduct,editProduct, deleteProduct} = require('../../Controller/Seller/SellerProductController');
const {productValidation} = require('../../Middlewares/CreateProductValidation')
const {editProductValidation} = require('../../Middlewares/EditProductValidation')
const {isSeller} = require('../../Middlewares/verifyRole');
const VerifyAccesstoken = require('../../Middlewares/VerifyAccesstoken');
const upload = require('../../Middlewares/ImageHandling');

Route.post('/seller/add-product',VerifyAccesstoken,isSeller,upload.array("images",6), productValidation ,addProduct);
Route.get('/seller/get-all-products', VerifyAccesstoken,isSeller,getAllProducts);
Route.get('/seller/getoneproduct/:id', VerifyAccesstoken, isSeller , getOneProduct)
Route.get('/seller/active-products', VerifyAccesstoken,isSeller,getActiveProduct)
Route.patch('/seller/edit-product/:id', VerifyAccesstoken, isSeller,upload.array("images", 6), editProductValidation ,editProduct)
Route.delete('/seller/isactive/:id', VerifyAccesstoken, isSeller, deleteProduct)
module.exports = Route;