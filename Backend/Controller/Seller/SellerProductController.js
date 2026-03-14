const productModel = require('../../Models/productModel');
const uploadToCloudinary = require('../../Services/CloudinaryUpload');
const cloudinary = require('../../Configuration/cloudConfig');
const {logger} = require("../../utils/logger");

const addProduct = async(req,res) => {
    try{
        console.log(req.body);
        const{name,description,basePrice,category,variants} = req.body;
        //handle images and upload to cloudinary
        let imagesURL = [];
        if(!req.files || req.files.length === 0 || req.files.length > 6 ){
            return res.status(400).json({success:false,message:"Images are required and Maximum six images are allowed"});
        }
        for(const file of req.files){
            const result = await uploadToCloudinary(file.buffer, "Products");
            imagesURL.push({
                url: result.secure_url,
                publicId:result.public_id
            });
        }
        const product = await productModel.create({
            seller:req.user?._id,
            name:name,
            description:description,
            basePrice:basePrice,
            category:category,
            variants:variants,
            images:imagesURL
        });
        return res.status(201).json({success:true,product});
    }
    catch(err){
        logger.error("Add Product failed",{
            error:err.message,
            stack:err.stack
        });
        return res.status(500).json({success:false,message:"Product creation failed"});
    }
}

const getAllProducts = async (req,res) => {
    try{
        const sellerId = req.user?._id;
        
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const skip = (page-1) * limit;
        
        const Products = await productModel.find({seller: sellerId}).skip(skip).limit(limit); 
        if(!Products){
            return res.status(404).json({success:false,message:"No Product Available"});
        }
        if(Products.length===0){
            return res.status(200).json({success:true,message:"No Product found", Products: []})
        }
        return res.status(200).json({success:true,Products});

    }
    catch(err){
        logger.error("Getting all products failed",{
            error:err.message,
            stack:err.stack
        });
        return res.status(500).json({success:false,message:"Failed to fetch seller all products"});
    }
}

const getActiveProduct = async(req,res) => {
    try{
        const page = Number(req.query.page);
        const limit = Number(req.query.limit);
        const skip = (1-page) * limit;

        const sellerId = req.user?._id;
        const activeProduct = await productModel.find({seller:sellerId, isActive:true}).skip(skip).limit(limit);
        if(activeProduct.length === 0){
            return res.status(200).json({success:true,message:"No active product", activeProduct:[]})
        }
        return res.status(200).json({success:true,activeProduct});
    }
    catch(err){
        logger.error("Getting seller active products",{
            error:err.message,
            stack:err.stack
        });
        return res.status(500).json({success:false,message:"Failed to fetch seller Active products"});
    }
}

const getOneProduct = async (req , res) => {
    try{
        const sellerId = req.user?._id;
        const {id} = req.params;
        const product = await productModel.findById(id);
        if(!product){
            return res.status(404).json({success:false,message:"This product is not exist"});
        }
        return res.status(200).json({success:true, product})

    }
    catch(err){
        logger.error("Getting one product",{
            error:err.message,
            stack:err.stack
        })
        return res.status(500).json({success:false,message:"Getting One product is failed"});
    }
}



const editProduct = async(req,res) => {
    try{
        const sellerId = req.user?._id;
        const {id} = req.params;
        const {name,description,category,basePrice,variants} = req.body;
        console.log(req.body);
        const product = await productModel.findOne({_id:id, seller:sellerId});
        if(!product){
            return res.status(404).json({success:false,Message:"Product is not exist"});
        }
        //handle images one is delete images and the other one is new images and also the image order.
        if(req.body.deleteImages){
            let deleteImages;
            try{
            deleteImages = JSON.parse(req.body.deleteImages);
            if(!Array.isArray(deleteImages)){
                return res.status(400).json({success:false,message:"Delete images must be an array"})
            }
            }
            catch{
                return res.status(400).json({success:false,message:"Invalid delete images format"})
            }
            for(const publicId of deleteImages){
                await cloudinary.uploader.destroy(publicId).catch( () => {});
            }
            product.images = product.images.filter(img => !deleteImages.includes(img.publicId));
        }

        if(req.files && req.files.length > 0){
            if(product.images.length + req.files.length > 6){
                return res.status(400).json({success:false,message:"Maximum 6 images are allowed to upload"});
            }
            for(const file of req.files){
                const result = await uploadToCloudinary(file.buffer, "Products");
                product.images.push({
                    url: result.secure_url,
                    publicId: result.public_id
                });
            }
        }

        //handle name, description category and base Price;
        if(name !==undefined)  product.name = name;
        if(description !== undefined)  product.description = description;
        if(category !== undefined)  product.category = category;
        if(variants !== undefined) product.variants = variants;
        if(basePrice !== undefined) product.basePrice = basePrice;

        await product.save();
        return res.status(200).json({success:true,message:"Product is edit successfully"});

    }
    catch(err){
        logger.error("Editing seller product failed",{
            error:err.message,
            stack:err.stack
        });
        return res.status(500).json({success:false,message:"Edit Product failed"});
    }
}

const deleteProduct = async(req,res) => {
    try{
        const sellerId = req.user?._id;
        const {id} = req.params;
        const product = await productModel.findOne({_id:id,seller:sellerId});
        if(!product){
            return res.status(404).json({success:false,message:"This product is not exist"});
        }
        if(!product.isActive){
            return res.status(400).json({success:false,message:"Product is already inactive"});
        }
        product.isActive = false;
        await product.save();
        return res.status(200).json({success:true,message:"Product is not active", product})
    }
    catch(err){
        logger.error("Updating cart failed",{
            error:err.message,
            stack:err.stack
        });
        return res.status(500).json({success:false,message:"Delete Product failed"});
    }
}


module.exports = {addProduct,getAllProducts,getActiveProduct,editProduct, deleteProduct,getOneProduct};

/*pagination means divide big data into small pieces or chunks using pages,skip,limit
...array   open array
...object  copy/merge object
If you see ..., ask yourself:

“Is it opening or collecting?”

parsedVariants = [
  { color: "Red", size: "M", price: "120" },
  { color: "Blue", size: "L", price: "100" },
  { color: "Black", size: "S", price: "150" }
];

*/