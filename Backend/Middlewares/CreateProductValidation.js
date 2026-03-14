const productValidation = (req,res,next) => {

    let {name,basePrice,category,description,variants} = req.body;
        //Basic fields check 

        if(!name || typeof name !== "string" || name.trim().length === 0){
            return res.status(400).json({success:false,message:"name is required and must be a string"});
        }
        if(!description || typeof description !== "string" || description.trim().length === 0){
            return res.status(400).json({success:false,message:"description is required and must be a string"});
        }
        if(!category || typeof category !== "string" || category.trim().length===0){
            return res.status(400).json({success:false,message:"Categiry is required and must be a string"});
        }
        const allowedCategories = ["home", "fashion", "electronics", "clothes", "shoes", "books"];
        const normalizeCategory = category.trim().toLowerCase();
        if(!allowedCategories.includes(normalizeCategory)){
            return res.status(400).json({success:false,message:"This category is not allowed"});
        }
        if(basePrice === undefined){
            return res.status(400).json({success:false,message:"Enter the valid basePrice"})
        }

        //convert the string basePrice into the Number and validate the basePrice.
        let numericBasePrice = Number(basePrice);
        if(!Number.isFinite(numericBasePrice) || numericBasePrice <= 0){
            return res.status(400).json({success:false,message:"Base price must be a valid Number"});
        }

        //validate the variants 
        if(!variants){
            return res.status(400).json({success:false,message:"Variants are required"});
        }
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
            console.log(v.color);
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
        const minPrice = Math.min(...variantPrices); // opens the array into the seperate values.
        if(numericBasePrice !== minPrice){
            return res.status(400).json({success:false,message:"Base Price must equal to lowest variant price"});
        }
        //attached cleaned data for controller.

        req.body.basePrice = numericBasePrice;
        req.body.variants = parsedVariants;
        req.body.category = normalizeCategory;

        next();
    }

    module.exports = {productValidation};