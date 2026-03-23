import React,{useState} from "react";
import SideBar from "../../Shared/Components/sideBar";
import { Outlet } from "react-router-dom";
import {Menu} from 'lucide-react'
import NavBar from "../../Shared/Components/NavBar";

const SellerLayout = () => {
    const [isOpen, setIsOpen] = useState(false);
    return(
        <div className="flex min-h-screen">

    {/*side Bar*/}
    <SideBar isOpen={isOpen} setIsOpen={setIsOpen} />
    <button className="fixed top-0 left-0 md:hidden z-30" onClick={() => setIsOpen(!isOpen)}> 
        <Menu className="w-7 h-7"/>
    </button>


    {/*Main content*/}
    <div className="flex flex-col flex-1">
        <NavBar />
        <main className="flex-1">
            <Outlet />
        </main>
        </div>

    </div>
)
}

export default SellerLayout;

//flex-1 takes all the remaining available space from parent.
//flex-1 only works if parent has height and using flex.
//  layout control the structure.