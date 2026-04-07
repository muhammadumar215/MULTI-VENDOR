const sentry = require('./Configuration/sentry');
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const app = express();
const publicRoute = require('./Routes/Customer/publicRoute');
const LoginRoute = require('./Routes/Authantication/LoginRoute');
const forgotPassword  = require('./Routes/Authantication/ForgotPassword');
const profileImage = require("./Routes/Authantication/ProfileImage");
const stripeRoute = require('./Routes/Stripe/stripe');
const sellerPayoutRoute = require('./Routes/Payout/sellerPayout');
const sellerAccountCreation = require('./Routes/Seller/StripeAccountRoute');
const sellerProductRoute = require('./Routes/Seller/ProductRoutes');
const sellerRoleUpgrade = require('./Routes/Seller/RoleUpgradeRoute');
const sellerDashboardSumary = require('./Routes/Seller/DashboardRoute');
const sellerOrdersAndSales = require('./Routes/Seller/ordersAndSalesRoute');
const customerCartRoute = require('./Routes/Customer/cartRoute');
const customerOrderRoute = require('./Routes/Customer/orderRoutes');
const customerAddressRoute = require('./Routes/Customer/AddressRoute');
const cookieParser = require("cookie-parser");
const cors = require("cors");


app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
})); //cross-origin-resource-sharing.

dotenv.config();// this will load the .env file into the process.env file.

//stripte Route
app.use(stripeRoute);

//middlewares
app.use(express.json());
app.use(express.urlencoded({extended:true})); // this parse the form data.
app.use(cookieParser());

//Authantication Route
app.use(LoginRoute);
app.use(forgotPassword);
app.use(profileImage);

//Customer Route
app.use(publicRoute);
app.use(customerCartRoute);
app.use(customerOrderRoute);
app.use(customerAddressRoute);

//Seller Route
app.use(sellerAccountCreation);
app.use(sellerProductRoute);
app.use(sellerRoleUpgrade);
app.use(sellerDashboardSumary);
app.use(sellerOrdersAndSales);
app.use(sellerPayoutRoute);

//function
sentry.setupExpressErrorHandler(app); // it track every request and than  capture error and send to sentry dashboard.

mongoose.connect(process.env.MONGO_URL)
.then( () => {
    console.log("Mongodb is connected successfully");
    app.listen(5000,() => {
        console.log(`server is running on http://localhost:5000`);
    })
})
.catch( () => {
    console.log("MongoDB connection failed");
})

//cookie-parser is an Express middleware that helps you:
//Read cookies sent by the browser in HTTP requests