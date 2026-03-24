import React from "react";
import {Routes,Route} from 'react-router-dom';
import SignUp from "../Features/Auth/Pages/SignUp";
import Login from "../Features/Auth/Pages/Login";
import AuthProvider from "../Features/Auth/AuthContext";
import ProtectedRoute from '../Shared/Components/ProtectedRoute';
import Dashboard from '../Features/Seller/Pages/Dashboard';
import SellerLayout from "../Layout/Seller/sellerLayout";
import AddProduct from "../Features/Seller/Pages/AddProducts";
import Products from "../Features/Seller/Pages/Products";
import EditProduct from "../Features/Seller/Pages/EditProducts";
import View from "../Features/Seller/Pages/View";
import Orders from "../Features/Seller/Pages/Orders";
import Sales from "../Features/Seller/Pages/sales";

function AppRoutes(){
    return(
        <div>
            <AuthProvider>
            <Routes>
                <Route path="/auth/signup" element={<SignUp />} />
                <Route path="/auth/login" element={<Login />} />

                <Route path="/seller" element={<ProtectedRoute> <SellerLayout /> </ProtectedRoute>}>
                <Route index element={<Dashboard />} />
                <Route path="addproducts" element={<AddProduct />}/>
                <Route path="products" element={<Products />} />
                <Route path="editproduct/:id" element ={<EditProduct />} />
                <Route path="viewproduct/:id" element={<View />} />
                <Route path="orders" element={<Orders />} />
                <Route path="sales" element={<Sales />} />
                </Route>
            </Routes>
            </AuthProvider>
        </div>
    )
}

export default AppRoutes;