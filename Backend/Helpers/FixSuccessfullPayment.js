const productModel = require('../Models/productModel');
const cartModel = require('../Models/CartModel');

export const fixSuccessfullPayment = async (order) => {
    try{
        // update the stock
        for(const item of order.products){
            await productModel.findOneAndUpdate({
                id:item.productId,
                "variants.color":item.variant.color,
                "variants.size":item.variant.size
            },
            { 
                $inc:{
                        "variants.$.stock": -Number(item.quantity),
                        sold: Number(item.quantity)
                    }},{session});
                }
            // clear cart 
            await cartModel.findOneAndUpdate({customer:customerId},
                {
                    $set:{
                        products: [],
                        totalPrice: 0
                    }
            },{session});
            // update order and payment Status
            order.paymentStatus = "PAID",
            order.orderStatus = "PROCESSING",
            order.save({session});
            await session.commitTransaction();
    }
    catch(err){
        await session.abortTransaction();
        throw err;
    }
    finally{
        await session.endSession();
    }
}

