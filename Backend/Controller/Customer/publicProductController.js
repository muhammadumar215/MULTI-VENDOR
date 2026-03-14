const productModel = require('../../Models/productModel');
const escapeRegex = require('../../Helpers/RegexEscape');
const {logger} = require("../../utils/logger");

const getPublicProducts = async(req,res) => {
    try{
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const skip = (page-1) * limit;

        const Products = await productModel.find({isActive:true}).sort({createdAt: -1}).skip(skip).limit(limit)
        .populate("seller", "username");

        return res.status(200).json({success:true, Products});    
    }
    catch(err){
        logger.error("Getting Public Products failed",{
            error:err.message,
            stack:err.stack
         });
        return res.status(500).json({success:false,Message:"Fetching all Products failed"});
    }
}

const getPublicProductById = async(req,res) => {
    try{
        const {id} = req.params;
        const product = await productModel.findOne({_id:id , isActive:true}).populate("seller", "username");
        if(!product){
            return res.status(404).json({success:false,Message:"This product is not exist"})
        }
        return res.status(200).json({success:true,product});
    }
    catch(err){
        logger.error("Getting single public product failed",{
            error:err.message,
            stack:err.stack
        });
        return res.status(500).json({success:false,Message:"Fetching Product failed"});
    }
}

const searchPublicProducts = async(req,res) => {
    try{
        let {keyword,category,maxPrice,minPrice,page=1,limit=10} = req.query;
        page = Number(page);
        limit = Number(limit);

        if(limit>10){
            limit = 10;
        }
        const skip = (page-1) * limit;

        let filter = {isActive:true};
        if(keyword){
            filter.name = {
                $regex: escapeRegex(keyword),
                $options: "i"
            }
        }
        if(category){
            filter.category = category;
        }
        if(minPrice || maxPrice){
            file.basePrice = {};
        if(minPrice) filter.basePrice.$gte = Number(minPrice);
        if(maxPrice) filter.basePrice.$lte = Number(maxPrice);
        }
        const Products = await productModel.find(filter).sort({createAt:-1}).skip(skip).limit(limit);
        return res.status(200).json({success:true,Products});
    }
    catch(err){
        logger.error("Searching public products failed",{
            error:err.message,
            stack:err.stack
        });
        return res.status(500).json({success: false, message: "Search failed"});
    }
}
module.exports = {getPublicProducts,getPublicProductById,searchPublicProducts}

//pagination means divide big data into small pieces or chunks using pages,skip,limit