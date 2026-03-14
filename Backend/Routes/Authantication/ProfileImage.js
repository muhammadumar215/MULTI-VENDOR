const express = require("express");
const Route = express.Router();
const verifyAccessToken = require('../../Middlewares/VerifyAccesstoken');
const {setProfileImage} = require('../../Controller/Authantication/ProfileImage');
const uploads = require('../../Middlewares/ImageHandling');

Route.put('/user/setprofileimage', verifyAccessToken, uploads.single("ProfileImage") ,setProfileImage);

module.exports = Route;

//The string "ProfileImage" here must match the field name sent from frontend (the <input name="ProfileImage" />)