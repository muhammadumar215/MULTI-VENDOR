import React, { useEffect, useState } from "react";

function StripeSkeletonReturn(){
    return(
      <div className="flex flex-col items-center justify-center gap-4 my-4 animation-pulse">

            <span className="bg-gray-300 w-64 h-10 rounded"></span>

         
            <span className="bg-gray-200 w-64 h-10 mt-4 rounded"></span>

            <div className="flex gap-4 bt-2 py-4">

                    <span className="bg-gray-200 w-32 h-10 rounded"></span>
                    
                    <span className="bg-gray-200 w-32 h-10 rounded"></span>
                    
            </div>

            <span className= "bg-gray-200 w-64 h-10 rounded"></span>
        
           <button className="bg-gray-200 w-32 h-10 rounded"></button> 

        </div>
    )
}

export default StripeSkeletonReturn;