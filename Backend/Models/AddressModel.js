const mongoose = require("mongoose");

const AddressSchema = mongoose.Schema({
    customer:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    name:{
        type:String,
        required:true
    },
    phoneNumber:{
        type:String,
        required:true
    },
    state:{
        type:String,
        required:true
    },
    city:{
        type:String,
        required:true
    },
    streetAddress:{
        type:String,
        required:true
    },
    postalCode:{
        type:String,
        required:true
    },
    isDefault:{
        type:Boolean,
        default:false
    }
},{timestamps:true});

const addressModel = mongoose.model("Address", AddressSchema);
module.exports = addressModel;

// Only one address is default address means it is true.