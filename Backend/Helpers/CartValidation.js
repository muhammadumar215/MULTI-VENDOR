const productModel = require('../Models/productModel');

const validateCartProducts = async(customerCart) => {
    for(const item of customerCart.products){
        // validate cart product;
        const productExist = await productModel.findOne({_id:item.productId, isActive:true});
        if(!productExist){
            throw new Error("This product is not exist");
        }
        const variantExist = productExist.variants.find(v => v.color === item.variant.color && v.size === item.variant.size);
        if(!variantExist){
            throw new Error("This variant is not exist");
        }
        if(variantExist.price !== item.price){
            throw new Error("Price mismatched");
        }
        if(variantExist.stock < item.quantity){
            throw new Error ("Insufficient stock")
        }
        return true;
    }
}

module.exports = validateCartProducts;