import React from "react";

export const BalanceCard = ({title,value}) => {
return (
    <div className="bg-white shadow-lg rounded-xl w-full">
        <div className="bg-gray-200 border-b border-gray-300 px-4 py-3 rounded-t-xl">
                <span className="text-gray-700 font-semibold text-lg">{title}</span>
            </div>
            <div className="border-b border-gray-200 px-4 py-6 flex justify-center">
                <span className="text-gray-800 font-bold text-2xl">{value}$</span>
                </div>
                    
                </div>
)
}