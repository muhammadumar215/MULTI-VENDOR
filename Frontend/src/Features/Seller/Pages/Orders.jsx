import React,{useEffect, useState} from "react";
import {fetchSellerOrders } from "../Services/sellerServices";
import { OrderFilterComponent } from "../Components/OrderFilter";
import { OrderTableComponent } from "../Components/OrderTable";
import { Pagination } from "../Components/Pagination";

function Orders(){
    const [orders , setOrders] = useState({newOrders: [], totalOrders: 0 });
    const [currentPage , setCurrentPage] = useState(1);
    const [startDate , setStartDate] = useState("");
    const [endDate , setEndDate] = useState("");
    const [orderStatus,setOrderStatus] = useState("");
    const [paymentStatus , setPaymentStatus] = useState("");
    const [error , setError] = useState("");

    const totalPages = Math.max(1 , Math.ceil(orders?.totalOrders/20));
    const allowedOrderStatus = ["PENDING", "PROCESSING", "DELIVERED", "COMPLETED", "CANCELLED"]
    const allowedPaymentStatus = ["PENDING", "PROCESSING" ,"PAID", "CANCELLED" , "REFUNDED", "FAILED"];
    const limit = 20;

    const Filter = [
        {type:"date", label: "Start Date", value:startDate, onChange:setStartDate},
        {type:"date", label: "Start Date", value:endDate, onChange: setEndDate},
        {type:"select", label: "Start Date", value:orderStatus, onChange: setOrderStatus, options:allowedOrderStatus},
        {type:"select",value:paymentStatus, label:"PaymentStatus" ,onChange: setPaymentStatus , options:allowedPaymentStatus},            
    ]
     

    useEffect(() => { 
        fetchOrdersData();
    },[currentPage]);

     const fetchOrdersData = async (page = currentPage) => {
            try{
                const res = await fetchSellerOrders(
                    page,
                    limit,
                    startDate,
                    endDate,
                    orderStatus,
                    paymentStatus
                );
                setOrders(res.data);
            }
            catch(err){
                console.log(err);
            }
        }

    const handleFilterData = async () => {
        setError("");
        if(!!startDate !== !!endDate){ // !!value convert to true or false
            setError("Please Select Both Start And End Date");
            return;
        }
        if((startDate && endDate) && (startDate > endDate)){
            setError("Start Date Cannot Be After End Date");
            return;
        }
       if(currentPage === 1){
         await fetchOrdersData(currentPage);
       }
       else{
        setCurrentPage(1);
       }
    }

     return( 
         <div>
            <div className="mt-6 mx-4">
            <span className="bg-white shadow-md text-gray-700 text-center font-semibold p-4 mt-6">YOUR ORDERS</span>
            </div>

            {/*Filter component*/}
        <OrderFilterComponent Filter={Filter} handleFilterData={handleFilterData} />

        {/*Order Table*/}
        <OrderTableComponent orders={orders}/>

        {error && <div>
            <span className="flex justify-center items-center text-red-700 text-lg ">{error}</span>
            </div>}

        <Pagination currentPage={currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage} />
        
        </div>
    )
}

export default Orders;