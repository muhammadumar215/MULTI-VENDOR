const orderModel = require('../../Models/OrderModel');
const sentry = require('../../Configuration/sentry');
const {logger} = require('../../utils/logger');


const sellerCalculatingSales = async (req,res) => {
    try{
        const sellerId = req.user?._id;
        if(!sellerId){
            return res.status(400).json({success:false,message:"Un-Authorized User"});
        }

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 1;
        const skip = (page-1) * limit;
        //filter object 
        let matchStage = {
            "products.seller": sellerId,
            orderStatus: {$in:["DELIVERED","COMPLETED"]},
            paymentStatus:{$in:["PAID"]}
        };

        if(req.query.startDate && req.query.endDate){
            matchStage.createdAt = {
                $gte:new Date(req.query.startDate),
                $lte:new Date(req.query.endDate)
            }
        }
          //seller total orders 
        const getOrders = await orderModel.aggregate([
            {
                $match: matchStage
        },
        {$unwind:"$products"},

        {
            $match:{
                "products.seller":sellerId
            }
        },

        //group to compress data.
        {
            $group:{
                _id:"$_id",
                orderStatus:{$first: "$orderStatus"},
                paymentStatus:{$first: "$paymentStatus"},
                customerId:{$first: "$customer"}, //save id to join letter.
                createdAt:{$first:"$createdAt"},
                totalAmount: {
                    $sum: {
                        $multiply:["$products.quantity" , "$products.price"]
                    }
                },
                products:{$push: "$products"}
            }
        },

        //$lookup to get the username

        {
            $lookup:{
                from: "users", // name of users collection
                localField: "customerId", // the field in order like $group 
                foreignField: "_id", // the field in user collecion
                as: "customer" // result will be in array.
            }
        },
        
        //flatter customer array. Converts customer: [ {...} ] → customer: {...}
        {$unwind: "$customer"},
        
        {
            $project:{
                totalAmount:1,
                orderStatus:1,
                paymentStatus:1,
                products:1,
                "customer.username": 1 //onlyusername
            }
        },
        //sort newest first
        {$sort:{createdAt:-1}},

        //facet
        {
            $facet:{
                totalOrders:[{$count:"count"}], //each facet must be array of stages.

                totalSales:[{
                    $group:{
                        _id:null,
                        sales:{$sum: "$totalAmount"}
                    }
                }],

                orders:[
                    {$skip: skip},
                    {$limit: limit}
                ]
            }
        }
        ]);
        const totalOrders = getOrders[0]?.totalOrders[0]?.count || 0;
        const totalSales = getOrders[0]?.totalSales[0]?.sales || 0;
        const newOrders = getOrders[0]?.orders;

        return res.status(200).json({success:true, totalOrders, newOrders, totalSales})
    }
    catch(err){
        sentry.captureException(err);
        logger.error("Seller calculating  Sales falied",{
            error:err.message,
            stack:err.stack
        })
    }
}

module.exports = {sellerCalculatingSales};

/*
Aggregation is very powerful. Big companies use it for reports, analytics, dashboards, revenue calculations.
Aggregation always return an array.
MongoDB aggregation always returns documents (objects).

Each facet runs like a small mini pipeline.
And each mini pipeline returns its own array.
Run multiple pipelines at the same time.
return all result in one object.

What $facet Returns  
 
It returns something like:

[
  {
    totalOrders: [
      { count: 25 }
    ],
    orders: [
      { order1 },
      { order2 },
      { order3 }
    ]
  }
]

.find() = “Give me documents”
.aggregate() = “Process documents step by step and calculate something”
Before:

{
  _id: 1,
  products: [
    { seller: "S1", price: 100 },
    { seller: "S2", price: 50 }
  ]
}


After $unwind:

{ _id: 1, products: { seller: "S1", price: 100 } }
{ _id: 1, products: { seller: "S2", price: 50 } }
 
Aggregation stages like:
$group
$sum
$avg
$count

Are accumulators.
*/
 
 