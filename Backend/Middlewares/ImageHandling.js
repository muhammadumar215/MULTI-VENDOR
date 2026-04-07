const multer = require("multer");
const path = require("path");

const storage = multer.memoryStorage();

const fileFilter = (req,file,cb) => {
    const allowedTypes = /jpg|jpeg|png/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimeType = allowedTypes.test(file.mimetype);
    if(extname && mimeType){
        cb(null,true)
    }
    else{
        cb(new Error("Only jpeg,jpg and png types are allowed"), false);
    }
}

const fileLimit = {
    fileSize: 2 * 1024 *1024
}

const uploads = multer({storage, fileFilter, limits:fileLimit});
module.exports = uploads;

//Memory storage is temporary storage in RAM so you can send files directly to Cloudinary without saving them locally. 
//1 KB = 1024 bytes
//1 MB = 1024 × 1024