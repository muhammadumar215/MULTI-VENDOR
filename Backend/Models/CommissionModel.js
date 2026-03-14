const mongoose = require("mongoose");

const commissionSchema = mongoose.Schema({
    orderId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Order",
        required:true
    },
    sellerId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    grossAmount:{  //Seller sold items worth ₹1000 => grossAmount = 1000
        type:Number,
        required:true
    },
    commissionRate:{ // platform commision percentage per item e.g 10%
        type:Number,
        required:true
    },
    commissionAmount:{
        type:Number,
        required:true
    },
    netAmount:{ // grassAmount-Commission, after commission
        type:Number,
        required:true
    },
    status:{
        type:String,
        enum:["PENDING", "EARNED", "CANCELLED", "PAID"],
        default: "PENDING"
    },
    earnedAt: Date,
    paidAt: Date,
},{timestamps:true});

commissionSchema.index({orderId: 1 , sellerId: 1},{unique:true});

const commissionModel = mongoose.model("Commission", commissionSchema);
module.exports = commissionModel;