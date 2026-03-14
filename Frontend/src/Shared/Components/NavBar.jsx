import React,{useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
import { Bell, ChevronDown } from "lucide-react";
import { getCurrentUser} from "../../Features/Auth/AuthService";
import context from '../../Shared/Hooks/useAuth';

const NavBar = () => {
    const [user , setUser] = useState(null);
    const [isDropDownOpen , setIsDropDownOpen] = useState(null);
    const navigate = useNavigate();
    const {logoutUser} = context();

    useEffect( () => {
        const fetchUser = async () => {
            const res = await getCurrentUser();
            setUser(res.data?.user);
        }
    fetchUser();
    },[])

    const handleLogout = async () => {
        try{
            const res = await logoutUser();
            navigate('auth/login');
        }
        catch(err){
            console.log(err);
        }
    }

    return(
        <div className="h-16 shadow-md border-b flex justify-between py-2 px-4 md:px-6">

            {/*Page Name*/}
        <div>
            <h2 className="font-bold text-gray-700 text-lg md:text-2xl py-2">Dashboard</h2>
        </div>
          
         {/*Notification and BellIcon*/}
        <div className="flex items-center gap-6">

        <div className="relative cursor-pointer">
            <Bell className="h-5 w-5 md:h-7 w-7 text-gray-700" />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">3</span>
        </div>

        <div className="flex items-center gap-4 cursor-pointer relative">
        <img className="w-10 h-10 rounded-full object-cover" src={user?.profileImage?.url}  alt="Profile Image"/>

        <div className="flex items-center gap-1 py-2">
            <span className="text-blue-500 font-bold text-sm md:text-xl">{user?.username}</span>
            <ChevronDown className="w-4 h-4" onClick={() => setIsDropDownOpen(!isDropDownOpen)}/>
                {isDropDownOpen && (
                    <div className="absolute w-40 top-14 right-0 bg-white shadow:md p-2 rounded-md border flex flex-col z-50">
                        <button className="w-full text-gray-900 p-2 text-center hover:bg-gray-100 rounded">Profile</button>
                        <button className="w-full text-gray-900 text-center p-2 hover:bg-gray-100 rounded" onClick={handleLogout}>Logout</button>
                        </div>
                )}
            </div>

        </div>

        </div>

    </div>
    )
}

export default NavBar;