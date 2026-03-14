const loginModel = require("../../Models/LoginModel");
const uploadToCloudinary = require('../../Services/CloudinaryUpload');
const {logger} = require('../../utils/logger');
const cloudinary = require('../../Configuration/cloudConfig');

const setProfileImage = async (req,res) => {
    try{
        const userId = req.user?._id;
        const user = await loginModel.findById(userId);
        if(!user){
            return res.status(404).json({success:false,message:"This user is not exist"});
        }
        if(!req.file){
            return res.status(400).json({success:false,message:"Profile image is required"});
        }
        //Delete old image if exists.
        if(user.profileImage?.publicId){
        await cloudinary.uploader.destroy(user.profileImage?.publicId).catch( () => {});
        }
        //upload the new image.
        const result = await uploadToCloudinary(req.file.buffer, "ProfileImage");
        user.profileImage = {
            url:result.secure_url,
            publicId:result.public_id
        };

        await user.save();

        return res.status(200).json({success:true,profileImage:user.profileImage});
    }
    catch(err){
        logger.error("Update Profile Image Failed", {
            error:err.message,
            stack:err.stack
        });
        return res.status(500).json({success:false,message:"Update Profile Image failed"});
    }
}
module.exports = {setProfileImage};

/*
{
  fieldname: 'image',
  originalname: 'profile.png',
  encoding: '7bit',
  mimetype: 'image/png',
  buffer: <Buffer ff d8 ff e0 ...>,
  size: 24567
}
upload.single("image")
req.file

upload.array("images", 5);
req.files
*/