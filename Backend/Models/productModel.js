const mongoose = require("mongoose");

const variantScehma = mongoose.Schema({
    color:{
        type:String,
        required:true
    },
    size:{
        type:String,
        required:true
    },
    stock:{
        type:Number,
        required:true
    },
    price:{
        type:Number,
        required:true
    }
});

const productSchema = mongoose.Schema({
    seller:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required:true
    },
    name:{
        type:String,
        required:true,
        trim: true
    },
    basePrice:{ //base price must equal to minimum variant.price
        type:Number,
        min:0,
        required:true
    },
    category:{
        type:String,
        enum:["home", "fashion", "electronics", "clothes", "shoes", "books"],
        required:true
    },
    variants:{
        type:[variantScehma],
        required:true
    },
    description:{
        type:String,
        required:true,
        trim:true
    },
    images:[
        {
            url:{
                type:String,
                required:true
            },
            publicId:{
                type:String,
                required:true
            }
        }
    ],
    isActive:{
        type:Boolean,
        default:true
    },
    sold:{
        type:Number,
        default: 0
    }
},{timestamps:true});

productSchema.index({seller:1});
productSchema.index({variants:1});

const productModel = mongoose.model("Product", productSchema);
module.exports = productModel;

//seller is a field name and 1 is ascending order.
//index make it fast and scalable
//url is for show images
//public id is for delete images

//.populate(path, select)
//path → the field name in your schema that stores the ObjectId
//select → which fields you want to fetch from the related collection
// .populate("user", "username email")
// .populate("products.productId"); 