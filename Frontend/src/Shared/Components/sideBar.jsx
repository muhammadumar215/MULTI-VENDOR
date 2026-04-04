import React from "react";
import { NavLink } from "react-router-dom";

const SideBar = ({isOpen, setIsOpen}) => {
    const links = [
        {name:"Dashboard" , path:"/seller"},
        {name:"Orders", path:"orders"},
        {name:"Products", path:"products"},
        {name:"Add Products", path:"addproducts"},
        {name:"Sales" , path:"sales"},
        {name:"Payouts", path:"payouts"},
        {name:"Payouts History", path: "payouts/history"}

    ]
    return(
        <aside className={`fixed md:static min-h-screen flex flex-col w-64 top-0 left-0 bg-gray-500 text-white font-bold gap-4 p-2 z-20
        transform ${isOpen? "translate-x-0" : "-translate-x-full"} md:translate-x-0 transition-transform duration-300`}>

        <h2 className="text-center my-4">Seller Pannel</h2>

        <nav className="flex flex-col gap-2">
        {links.map((link) => (
            <NavLink key={link.name} to={link.path} onClick={() => setIsOpen(false)} className="px-4 py-2 rounded hover:bg-gray-700">
                {link.name}
            </NavLink>
        ))}
        </nav>
        </aside>
    )                   
}

export default SideBar;

/*
NavLink automatically tells you if this link is the current page.
It gives you isActive = true if the page matches the link.
We use this, to style the active link differently.
{({ isActive }) =>
      `px-4 py-2 rounded hover:bg-gray-700 ${
        isActive ? "bg-gray-700 font-semibold" : ""
      }`
    }

translate means move something.   
 */