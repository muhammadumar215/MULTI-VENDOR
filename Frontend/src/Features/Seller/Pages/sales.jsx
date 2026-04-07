import React, { useState } from "react";
import { OrderFilterComponent } from "../Components/OrderFilter";
import { getDateRange } from "../Components/Date";
import {fetchSellerSales} from '../Services/sellerServices';
import { DashboardCard } from "../Components/Dashboardcard";
import {DollarSign,ShoppingCart} from 'lucide-react'; 
import { OrderTableComponent } from "../Components/OrderTable";
import { Pagination } from "../Components/Pagination";

function Sales(){
    const [summary,setSummary] = useState({newOrders: [], totalOrders: 0 , totalSales: 0})
    const [startDate,setStartDate] = useState("");
    const [endDate,setEndDate] = useState("");
    const [selectedPreset , setSelectedPreset] = useState("");
    const [currentPage , setCurrentPage] = useState(1);

    const limit = 10;
    const allowedPreset = ["Today", "Current Week", "Last Week", "Current Month", "Last Month", "Custom"];
    const totalPages = Math.max(1 , Math.ceil(summary?.totalOrders/limit));

    const handlePresetChange = (preset) => {
        setSelectedPreset(preset)
        if(preset !== "Custom"){
        const {startDate,endDate} = getDateRange(preset);
        setStartDate(startDate);
        setEndDate(endDate);
    }
    else{
        setStartDate("");
        setEndDate("");
    }
}

    const Filter = [
        {type:"select",label:"Preset", value:selectedPreset,onChange:handlePresetChange, options:allowedPreset},
        ...(selectedPreset === "Custom"? [
            {type:"date" , label: "Start Date" , value: startDate , onChange:setStartDate},
            {type:"date", label: "End Date" , value: endDate , onChange:setEndDate}
        ]: [])
    ];
    const handleFilterData = async () => {
        try{
            const res = await  fetchSellerSales(currentPage,limit,startDate,endDate);
            setSummary(res.data);
        }
        catch(err){
            console.log(err);
        }
    }
    return(
        <div>

            <div className="mt-6 mx-4">
                <span className="bg-white shadow-md text-gray-700 text-center font-semibold p-4 mt-6">YOUR SALES</span>
            </div>
           
            <OrderFilterComponent Filter={Filter} handleFilterData={handleFilterData} />

            <div className="grid grid-cols-1 mt-4 gap-2 mx-6 sm:grid-cols-2 sm:mx-6 sm:gap-6 lg:grid-cols-2 ">
                <DashboardCard icon={ShoppingCart} title="Total Orders" value={summary?.totalOrders || 0} color='bg-blue-500' />
                <DashboardCard icon={DollarSign} title="Total Sales" value={summary?.totalSales || 0} color='bg-yellow-500' />
            </div>
            
            <OrderTableComponent orders={summary}/>

            <Pagination currentPage={currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage} />

        </div>
    )
}

export default Sales;
