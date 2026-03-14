const cloudinary = require('../Configuration/cloudConfig');

const uploadToCloudinary = (bufferFile , folderName) => {
    return new Promise((resolve,reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {folder: folderName},
            (error,result) => {
                if(error) return reject(error);
                return resolve(result);
            }
        );
    stream.end(bufferFile);
    })
}

module.exports = uploadToCloudinary;

// stream send data in chunks, instead of send all data at once