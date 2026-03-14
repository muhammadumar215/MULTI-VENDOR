const express = require("express");
const Route = express.Router();
const {Registration,Login,Logout,refreshToken,getCurrntUser} = require('../../Controller/Authantication/LoginController');
const {RegistrationValidation,LoginValidation} = require('../../Middlewares/LoinAuthantication');
const ValidateRequest = require('../../Middlewares/ValidateRequest');
const verifyRefreshToken = require("../../Middlewares/VerifyRefreshToken");
const verifyAccessToken = require('../../Middlewares/VerifyAccesstoken');

Route.post('/auth/registration',RegistrationValidation,ValidateRequest,Registration);
Route.post('/auth/login',LoginValidation, ValidateRequest ,Login);
Route.post('/refresh-token',verifyRefreshToken, refreshToken )
Route.get('/auth/currentuser',verifyAccessToken, getCurrntUser);
Route.post('/auth/logout',verifyAccessToken ,Logout )

module.exports = Route;  