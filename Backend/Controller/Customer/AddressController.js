const addressModel = require('../../Models/AddressModel');
const {logger} = require('../../utils/logger');

const createAddress = async (req,res) => {
    try{
        const {name,phoneNumber,state,city,streetAddress,postalCode} = req.body;

        if(!name || !phoneNumber || !state || !city || !streetAddress || !postalCode){
            return res.status(400).json({success:false,message:"All fields are required"});
        }
        const customer = req.user?._id;
        const addressExist = await addressModel.findOne({customer:customer});
        if(!addressExist){
        const address = await addressModel.create({
            customer: req.user._id,
            name:name,
            phoneNumber:phoneNumber,
            state:state,
            city:city,
            streetAddress:streetAddress,
            postalCode:postalCode,
            isDefault:true
        });
        return res.status(201).json({success:true,message:"Address is created", address})
    }
    const address = await addressModel.create({
            customer: req.user._id,
            name:name,
            phoneNumber:phoneNumber,
            state:state,
            city:city,
            streetAddress:streetAddress,
            postalCode:postalCode
    });
    
    return res.status(201).json({success:true,address})
}

    catch(err){
        logger.error("Creating adderss failed",{
            error:err.message,
            stack:err.stack
         });
        return res.status(500).json({success:false,message:"Adding address failed"});
    }
}

const changeDefaultAddress = async (req,res) => {
    try{
        const customer = req.user?._id;
        const {newDefaultAddressId} = req.body;
        if(!newDefaultAddressId){
            return res.status(400).json({success:false,message:"Default address id is required"});
        }
        await addressModel.updateMany({customer:customer, isDefault:true}, {isDefault:false});
        await addressModel.findOneAndUpdate({_id: newDefaultAddressId,customer:customer},{isDefault:true});

        return res.status(200).json({success:true,message:"Default address is changes"});
    }
    catch(err){
          logger.error("Changing Default Address failed",{
            error:err.message,
            stack:err.stack
         });
        return res.status(500).json({success:false,message:"changing default address failed"});
    }
}

const getDefaultAddress = async (req,res) => {
    try{
        const customer = req.user?._id;
        const defaultAddress = await addressModel.findOne({customer:customer,isDefault:true});
        if(!defaultAddress){
            return res.status(400).json({success:false,message:"Default address is not exist"});
        }
        return res.status(200).json({success:true,defaultAddress});
    }
    catch(err){
        logger.error("Getting Default adderss failed",{
            error:err.message,
            stack:err.stack
         });
        return res.status(500).json({success:false,message:"Getting default address is failed"});
    }
}

module.exports = {createAddress,changeDefaultAddress,getDefaultAddress};