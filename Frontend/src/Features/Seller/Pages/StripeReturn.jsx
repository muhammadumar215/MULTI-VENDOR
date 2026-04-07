import React, { useEffect, useState } from "react";
import { stripeStatusConfig } from "../Configuration/StripeStatusConfig";
import { fetchSellerStripeData } from "../Services/sellerServices";
import StripeSkeletonReturn from "../Components/Skeleton";

function StripeReturn(){
    const [sellerData, setSellerData] = useState(null);
    const [loading,setLoading] = useState(true);
    const config = stripeStatusConfig[sellerData?.accountStatus] || stripeStatusConfig.NOT_CONNECTED;
    const Icon = config.icon;
    const buttonText = config?.return?.buttonText || config.buttonText;

    useEffect( () => {
        const fetchSellerData = async () => {
            try{
                const res = await fetchSellerStripeData();
                setSellerData(res.data?.data?.account);            
            }
            catch(err){
                console.log(err);
            }
            finally{
                setLoading(false);
            }
        }
        fetchSellerData();
    },[]);
    return(
        loading ? (<StripeSkeletonReturn />) :
            ( 
        <div className="bg-white shadow-lg rounded-xl flex flex-col items-center gap-4 my-4 mx-4 sm:mx-16 pb-2">

            <span className="text-gray-600 font-bold text-xl sm:text-3xl">{config.title}</span>

         
            <span className="text-gray-500 font-medium text-lg sm:text-2xl mt-4 mx-2">Your Stripe account is connected successfully.</span>

            <div className="flex gap-4 mt-2 py-4">
                    <span className="text-gray-700 text-md sm:text-xl font-bold">Status: </span>
                <div className={`${config.bg} py-1 px-2 flex justify-center items-center rounded-lg gap-2`}>
                    <div className="w-7 h-7 flex items-center justify-center bg-white rounded-full">
                        <Icon  className={`${config.iconColor} bg-white rounded-full w-6 h-6`}/>
                    </div>
                    <span className="text-white text-lg font-semibold">{sellerData?.accountStatus}</span>
                    </div>
            </div>

            <span className={`${config.descriptionColor} font-medium text-md sm:text-xl mx-2`}>{config.description}</span>
        
          <div className="w-full px-4 flex justify-center">
            <button className="button-variant">{buttonText}</button> 
          </div>
        </div>) 
    )
}
export default StripeReturn;