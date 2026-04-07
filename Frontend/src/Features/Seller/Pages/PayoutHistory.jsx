import React,{useState,useEffect} from "react";
import { fetchPayouHistoryData } from "../Services/sellerServices";
import { BalanceCard } from "../Components/BalanceCard";
import {History} from 'lucide-react';

function PayoutHistory(){
    const [payoutData, setPayoutData] = useState(null);
    const [loading,setLoading] = useState(false);

    useEffect ( () => {
        const fetchPayoutHistory = async (req,res) => {
            try{
                const res = await fetchPayouHistoryData();
                setPayoutData(res.data?.data);
            }
            catch(err){
                console.log(err);
            }
        }
    fetchPayoutHistory();
    },[]);
    return(
        <div>
            <div className="flex flex-col md:flex-row items-center md:justify-center mx-4 md:mx-16 my-4 gap-4">
                <BalanceCard title={"Total Payouts"} value={payoutData?.totalPaidOut || 0}$ />
                <BalanceCard title={"Last Payout"}  value={payoutData?.lastPaidOut || 0}$/>
                <BalanceCard title={"Processing Payouts"} value={payoutData?.totalProcessingPaidOut || 0}$/>
            </div>

            <div className="bg-white shadow-md flex items-center gap-4 mx-16 my-4 w-full md:w-[45%] lg:w-auto">
                 <History className="text-blue-500 w-8 h-8 ml-4 my-4"  />
                <span className="text-gray-600 text-2xl font-bold my-4">Payout History</span>
            </div>


        </div>
    )
}

export default PayoutHistory;