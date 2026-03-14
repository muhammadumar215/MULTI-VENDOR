const cartModel = require('../../Models/CartModel');
const productModel = require('../../Models/productModel');
const {logger} = require("../../utils/logger");

const addToCart = async(req,res) => {
    try{
        const customerId = req.user?._id;
        const {productId,variant,quantity} = req.body;
        if(!productId || !variant || !variant.color || !variant.size){
            return res.status(400).json({success:false,Message:"product and variants are required"});
        }
        const product = await productModel.findOne({_id:productId,isActive:true});
        if(!product){
            return res.status(404).json({success:false,Message:"This product is not exist"});
        }
        //find price
        const selectedVariant = product.variants.find(v => v.color === variant.color && v.size===variant.size);
        if(!selectedVariant){
            return res.status(400).json({success:false,message:"Invalid Product variant"});
        }
        if(quantity && selectedVariant.stock < quantity){
            return res.status(400).json({success:false,Message:"Insufficient stock"});
        }
        const qty = quantity && quantity > 0? quantity: 1;
        let customerCart = await cartModel.findOne({customer:customerId});
        if(!customerCart){
            customerCart = await cartModel.create({
                customer:customerId,
                totalPrice: 0,
                products:[{
                    seller:product.seller,
                    productId: productId,
                    variant: variant,
                    quantity: qty || 1,
                    price: selectedVariant.price,
                }]});
        }
        else{
            const item = customerCart.products.find(p => p.productId?.toString()===productId && p.variant.color === variant.color
            && p.variant.size === variant.size);
            if(item){
                item.quantity += qty || 1; 
            }
            else{
                customerCart.products.push({
                    seller: product.seller,
                    productId:productId,
                    variant:variant,
                    quantity: qty || 1,
                    price: selectedVariant.price})
            }
        }
        customerCart.totalPrice = customerCart.products.reduce((sum,item) => {
                return sum + item.quantity * item.price;
            },0);
        await customerCart.save();
        return res.status(200).json({success:true,customerCart});    
    }
    catch(err){
        logger.error("Add to cart failed",{
            error:err.message,
            stack:err.stack
        });
        return res.status(500).json({success:false,message:"Add to Cart Failed"})
    }
}

const getCart = async(req,res) => {
    try{
        const customerId = req.user?._id;
        const cart = await cartModel.findOne({customer:customerId}).populate("products.productId" , "name images category");
        if(!cart){
            return res.status(404).json({success:false,Message:"This customer has no cart"});
        }
        return res.status(200).json({success:true,cart});
    }
    catch(err){
        logger.error("Getting cart failed", {
            error:err.message,
            stack:err.stack
        });
        return res.status(500).json({success:false,Message:"Getting customer cart failed"});
    }
}

const updateCart = async(req,res) => {
    try{
        const customerId = req.user?._id;
        const {productId,variant ,quantity} = req.body;
        const qty = Number(quantity);
        if(!productId || !variant || !variant?.color || !variant?.size || !Number.isFinite(qty) || quantity < 1){
            return res.status(400).json({success:false,Message:"Product, variant and quantity is required"});
        }
        const cart = await cartModel.findOne({customer:customerId});
        if(!cart || cart.products.length === 0){
            return res.status(404).json({success:false,Message:"This customer has no cart or empty cart"});
        }
        const item = cart.products.find(p => p.productId.toString() === productId && p.variant.color === variant.color
                      && p.variant.size === variant.size);
        if(!item){
            return res.status(400).json({success:false,Message:"Cart Item not found"});
        }
        item.quantity = qty;
        cart.totalPrice = cart.products.reduce((sum,item) => {
            return sum + item.price * item.quantity;
        },0);
        await cart.save();
        return res.status(200).json({success:true,cart});
    }
    catch(err){
        logger.error("Updating cart failed",{
            error:err.message,
            stack:err.stack
        });
        return res.status(500).json({success:false,Message:"cart updation failed"});
    }
}

    const removeProduct = async(req,res) => {
        try{
            const customerId = req.user?._id;
            const {productId,variant} = req.body;
            if(!productId || !variant ||  !variant.color || !variant.size){
                return res.status(400).json({success:false,Message:"Product variant is required"});
            }
            let cart = await cartModel.findOne({customer:customerId});
            if(!cart || cart.products.length===0){
                return res.status(404).json({success:false,Message:"This cart is empty"});
            }
            cart.products  = cart.products.filter(p => !(p.productId.toString() === productId && p.variant.color === variant.color
                    && p.variant.size === variant.size));
            cart.totalPrice = cart.products.reduce((sum,item) => {
                return sum + item.price * item.quantity;
            },0);
            await cart.save();
            return res.status(200).json({success:true,cart})
        }
        catch(err){
            logger.error("Removing cart product failed",{
                error:err.message,
                stack:err.stack
            });
            return res.status(500).json({success:false,Message:"cart deletion failed"});
        }
    }

module.exports = {addToCart,getCart, updateCart, removeProduct};

//WHAT filter() DOES (Simple)
//filter() keeps items that return true
//It removes items that return false