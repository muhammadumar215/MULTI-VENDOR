import React, { useState } from "react";
import {AlertTriangle} from 'lucide-react';

function StripeRefresh(){
    const [loading,setLoading] = useState(false);
    const handleStripeRefresh = async () => {
        try{
            const res = await createStripeAccountAndOnBoardingLink();
            window.location.href = res.data?.url
        }
        catch(err){
            console.log(err);
        }
    }
    
   return(
    <div className="bg-white shadow-lg rounded-xl mx-4 md:mx-16 my-4 flex flex-col items-center gap-4 p-6">

        <span className="text-gray-700 font-bold text-lg sm:text-2xl border-b-2 pb-1 border-gray-400">SESSION EXPIRED</span>

        <span className="text-gray-500 font-semibold text-md sm:text-xl">Your session with Stripe has expired or was cancelled</span>

        <span className="text-gray-600 font-base text-base sm:text-md">Click below to restart the process</span>

        <AlertTriangle className="text-yellow-400 h-16 w-16" />

        <button className="button-variant" onClick={handleStripeRefresh}>Retry Setup</button>
         </div>
   )   
}

export default StripeRefresh; 