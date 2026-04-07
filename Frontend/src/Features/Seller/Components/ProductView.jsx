import React from "react";

export const ProductDetailComponent = ({heading,value}) => {
    return(
    <div className="grid grid-cols-2 border-b-2 border-gray-300 gap-1"> 
        <span className="text-gray-600 font-semibold text-lg">{heading}: </span>
        <span className="text-gray-500 font-semibold text-lg">{value}</span>
    </div>
    )
} 