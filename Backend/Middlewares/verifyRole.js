
const isSeller = (req,res,next) => {
    if(!req.user?.role.includes("seller")){
        return res.status(403).json({success:false,Message:"Access Denied, seller only"});
    }
    next();
}

const isAdmin = (req,res,next) => {
    if(req.user?.role !== "admin"){
        return res.status(403).json({success:false,Message:"Access Denied, admin only"});
    }
    next();
}

const isCustomer = (req,res,next) => {
    if(!req.user.role.includes("user")){
        return res.status(403).json({success:false,Message:"Access Denied, customer only"});
    }
    next();
}
module.exports = {isSeller,isAdmin, isCustomer};