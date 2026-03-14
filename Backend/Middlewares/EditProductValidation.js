const editProductValidation = (req,res,next) => {

    let {name,basePrice,category,description,variants} = req.body;
        //Basic fields check 

    if(name !== undefined){
        if(typeof name !== "string" || name.trim().length === 0){
            return res.status(400).json({success:false,message:"name is required and must be a string"});
        }
    }
    
    if(description !== undefined){
        if(typeof description !== "string" || description.trim().length === 0){
            return res.status(400).json({success:false,message:"description is required and must be a string"});
        }
    }

    if(category !== undefined){
        if(typeof category !== "string" || category.trim().length===0){
            return res.status(400).json({success:false,message:"Categiry is required and must be a string"});
        }
        const allowedCategories = ["home", "fashion", "electronics", "clothes", "shoes", "books"];
        category = category.trim().toLowerCase();
        if(!allowedCategories.includes(category)){
            return res.status(400).json({success:false,message:"This category is not allowed"});
        }
        req.body.category = category;
    }

    if(basePrice !== undefined){
            basePrice = Number(basePrice);
            if(!Number.isFinite(basePrice) || basePrice <= 0){
                return res.status(400).json({success:false,message:"Valid Base Price is required"});
            }
            req.body.basePrice = basePrice;
        }


        //validate the variants
    if(variants !== undefined){ 
        let parsedVariants = variants;
        if(typeof variants === "string"){
            try{
                parsedVariants = JSON.parse(variants);
            }
            catch{
                return res.status(400).json({success:false,message:"Invalid variant format"});
            }
            if(!Array.isArray(parsedVariants) || parsedVariants.length === 0){
                return res.status(400).json({success:false,message:"Variant must be a non empty array"})
            }
        }
        for(const v of parsedVariants){
            if(!v.color || typeof v.color !== "string" || !/^[A-Za-z0-9\s- ]+$/.test(v.color)){
                return res.status(400).json({success:false,message:"Please enter the valid color"});
            }
            if(!v.size || typeof v.size !== 'string'){
                 return res.status(400).json({success:false,message:"Please enter the valid size"});
            }
            if(!v.price || !Number.isFinite(Number(v.price)) || Number(v.price) <= 0 ){
                 return res.status(400).json({success:false,message:"Please enter the valid Price"});
            }
            if(!v.stock || !Number.isFinite(Number(v.stock)) || Number(v.stock) < 0 ){
                 return res.status(400).json({success:false,message:"Please enter the valid stock"});
            }
            v.price = Number(v.price);
            v.stock = Number(v.stock);
        }

        const variantPrices = parsedVariants.map( v => v.price);
        const minPrice = Math.min(...variantPrices);
        if(basePrice !== minPrice){
            return res.status(400).json({success:false,message:"Base Price must equal to lowest variant price"});
        }
        req.body.variants = parsedVariants;
    }

        next();
    }

    module.exports = {editProductValidation};