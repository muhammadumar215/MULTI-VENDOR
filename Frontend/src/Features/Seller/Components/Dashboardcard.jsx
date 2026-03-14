import React from "react";

export const DashboardCard = ({icon:Icon, title , value , color}) => {
    return(
    <div className={`shadow-md rounded ${color}`}>
      <div className="flex items-center ml-2 gap-2 border-b-2 p-2 sm:gap-4">
        <Icon className="text-white w-5 h-5 sm:w-10 sm:h-10" />
        <h1 className="text-white font-bold text-sm sm:text-2xl">{title}</h1>
      </div>
      <h1 className="text-white font-bold text-sm p-2 text-center sm:text-2xl">{value}</h1>
    </div>
    )
}