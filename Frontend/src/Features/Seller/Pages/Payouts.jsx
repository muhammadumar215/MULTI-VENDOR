import React, { useEffect, useState } from "react";
import {CreditCard,} from 'lucide-react';
import { createStripeAccountAndOnBoardingLink, deleteStripeAccount, withDrawRequest } from "../Services/sellerServices";
import { fetchSellerStripeData } from "../Services/sellerServices";
import { PayoutComponent } from "../Components/Payout";
import { BalanceCard } from "../Components/BalanceCard";

function Payouts(){
const [sellerData , setSellerData] = useState(null);
const [payoutMessage,setPayoutMessage] = useState(null);
const [loading , setLoading] = useState(false);

useEffect ( () => {
    const fetchStripeData = async () => {
        try{
            const res = await fetchSellerStripeData();
            console.log(res.data?.data);
            setSellerData(res.data?.data);
        }
        catch(err){
            console.log(err);
        }
    }
    fetchStripeData();
},[]);


const handleAction = (action) => {
    switch(action){
        case "onboarding" :
            createStripeAccountAndOnBoardingLink().then(res => (
                window.location.href = res.data?.url
            ));
            break;
    }
}

const handlePayoutTransfer = async () => {
    try{
        const res = await withDrawRequest();
        setPayoutMessage(res.data);
    }
    catch(err){
        console.log(err);
    }
}

    return(
        <div>
            <div className="bg-white shadow-md mx-4 md:mx-16 my-4 md:my-8 p-2 rounded-xl">

                <div className="flex gap-4 items-center pb-3 border-b-2 border-gray-200">
                    <CreditCard className="text-blue-700 w-8 h-8" />
                    <span className="text-gray-700 font-bold text-xl md:text-2xl">Payout Account</span>
                </div>

               <PayoutComponent Data={sellerData?.account} handleAction={handleAction}/>

            </div>

            <div className="flex flex-col md:flex-row items-center md:justify-center mx-4 md:mx-16 my-4 gap-4">
                <BalanceCard title={"Available Balance"} value={sellerData?.wallet?.availabeBalance}/>
                <BalanceCard title={"Pending Balance"} value={sellerData?.wallet?.pendingBalance} />
                <BalanceCard title={"Total Earned"} value={sellerData?.wallet?.totalEarning}/>
            </div>
           
        <div className="flex justify-center">
            <button onClick={handlePayoutTransfer} className="button-variant" disabled={sellerData?.wallet?.availabeBalance < 1}>Withdraw</button>
                </div>
            {/*<button onClick={handleDelete}>Delete</button>*/}
        </div>
    )
}

export default Payouts;