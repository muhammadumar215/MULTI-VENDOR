import React from "react";
import useAuth from "../Hooks/useAuth";
import { Navigate } from "react-router-dom";


function ProtectedRoute({children}){
    const {user,authReady} = useAuth();
    if(!authReady) return  <div>Loading.....</div>
    if(!user || !user.role.includes('seller')){
        return <Navigate to={'/auth/login'} replace />
    }
    return children;
}

export default ProtectedRoute;