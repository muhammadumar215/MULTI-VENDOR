const orderModel = require('../../Models/OrderModel');
const cartModel = require('../../Models/CartModel');
const validateCartProducts = require('../../Helpers/cartValidation');
const {logger} = require('../../utils/logger');


const createOrder = async(req,res) => {
    try{
        const customerId = req.user?._id;
        const cart = await cartModel.findOne({customer:customerId});
        if(cart===undefined || cart.products.length === 0){
            return res.status(404).json({success:false,message:"This cart is empty"});
        }
        const iscartValidate = await validateCartProducts(cart);
        if(!iscartValidate){
            return res.status(400).json({success:false,message:"Your cart is not validate, order failed"});
        }
        let totalAmount = 0;
        const orderProducts = cart.products.map(item => {
            const price = item.price * item.quantity;
            totalAmount += price;
            return{
                seller: item.seller,
                productId: item.productId,
                quantity: item.quantity,
                price: item.price,
                variant:item.variant
            }
        });
        const createOrder = await orderModel.create({
            customer: customerId,
            products: orderProducts,
            totalPrice: Number(totalAmount),
            paymentIntentId:null
        });

        const order = await createOrder.populate("customer", "username")
        //const populateOrder = await order.populate("products.seller", "username");
        return res.status(201).json({success:true,message:"Order is created successfully", order});
    }
    catch(err){
        logger.error("Create Order Failed", {
            error: err.message,
            stack:err.stack
        })
        return res.status(500).json({success:false,message:"Order creation failed"});
    }
}

const getSingleCustomerAllOrders = async(req,res) => {
    try{
        const customerId = req.user?._id;
        const orders = await orderModel.find({customer:customerId});
        if(orders === undefined){
            return res.status(404).json({success:false,message:"You place no orders"});
        }
        return res.status(200).json({success:true,orders});
    }
    catch(err){
        logger.error("Getting single customer all order failed", {
            error:err.message,
            stack:err.stack
        });
        return res.status(500).json({success:false,message:"Fetching single customer all orders failed"});
    }
}

const getSingleOrder = async(req,res) => {
    try{
    const customerId = req.user?._id;
    const orderId = req.params;
    if(orderId === undefined){
        return res.status(400).json({success:false,message:"Order Id is missing"});
    }
    const order = await orderModel.findOne({_id: orderId,customer:customerId});
    if(order === undefined){
        return res.status(200).json({success:false,message:"This order is not exist"});
    }
    return res.status(200).json({success:false,order});
}
    catch(err){
        logger.error("Getting single order detail failed", {
            error:err.message,
            stack:err.stack
        });
        return res.status(500).json({success:false,message:"Fetching this order is failed"});
    }
}



module.exports = {createOrder, getSingleCustomerAllOrders,getSingleOrder};