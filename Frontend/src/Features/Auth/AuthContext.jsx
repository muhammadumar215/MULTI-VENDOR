import React,{createContext, useEffect, useMemo, useState, useCallback} from "react";
import { getCurrentUser, refreshToken,login, logout } from "./AuthService";
import { setAccessToken } from "../../Services/api";

export const AuthContext = createContext();

function AuthProvider({children}){
    const [authReady, setAuth] = useState(false);
    const [user,setUser] = useState(null);

    useEffect( () => {
        const initAuth = async () => {
        try{
            const response = await refreshToken();
            setAccessToken(response.data?.accessToken);

            //than we call the currentuser.
            const res = await getCurrentUser();
            setUser(res.data.user); 
        }
        catch(err){
            setUser(null);
            setAccessToken(null);
        }

        finally{
            setAuth(true);
        }
    }
    initAuth();
    },[])

    const loginUser = useCallback ( async (data) => {
        const res = await login(data);
        setAccessToken(res.data?.accessToken);
        setUser(res.data?.user);
        return res;
    },[])

    const logoutUser = useCallback( async () => {
        await logout();

        setAccessToken(null);
        setUser(null);
    },[])

    const context = useMemo( () => ({ //Only recreate this object if dependencies change."
        authReady,
        user,
        loginUser,
        logoutUser,
    }),[user,authReady]);

    return(
        <AuthContext.Provider value={context}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider;

/*
Every time AuthProvider re-renders. The objects like authready user logiUser and logoutUser created again. Even they are not change.
{} !== {} Even if content is same, JS treats them as different objects because they live in different memory addresses.
 objects are compared by reference not value.
 So React thinks:

"Oh! New object! Context value changed!"
Then ALL components using AuthContext re-render.
Even if nothing actually changed.
That is BAD for performance.
*/