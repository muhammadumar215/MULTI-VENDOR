import React from "react";

export function OrderFilterComponent({
    startDate,
    endDate,
    orderStatus,
    paymentStatus,
    setStartDate,
    setEndDate,
    setOrderStatus,
    setPaymentStatus,
    allowedPaymentStatus,
    allowedOrderStatus,
    handleFilterData
}){
    return(
            <div className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap justify-center items-center items-stretch mt-4 mx-4 gap-8">
                
                <div className="bg-white shadow-md p-4 w-full md:w-[45%] lg:w-auto">
                    <label className="text-gray-700 font-semibold" id="startdate">Start Date: </label>
                    <input
                        id="startdate" 
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)} />
                    
                    </div>
                
                <div className="bg-white shadow-md p-4 w-full md:w-[45%] lg:w-auto">
                    <label className="text-gray-700 font-semibold" id="enddate">End Date: </label>
                    <input
                        id="enddate" 
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)} />
                    
                    </div>

                <div className="bg-white shadow-md p-4 w-full md:w-[45%] lg:w-auto">
                    <select value={orderStatus} onChange={(e) => setOrderStatus(e.target.value)}>
                        <option value="">Select OrderStatus</option>
                            {allowedOrderStatus.map((status) => 
                                <option key={status} value={status}>
                                    {status}
                                        </option>)}
                    </select>
                </div>

                
                <div className="bg-white shadow-md p-4 w-full md:w-[45%] lg:w-auto">
                    <select value={paymentStatus} onChange={(e) => setPaymentStatus(e.target.value)}>
                        <option value=''>Select PaymentStatus</option>
                            {allowedPaymentStatus.map((status) => 
                                <option key={status} value={status}>
                                    {status}
                                        </option>)}
                    </select>
                </div>

                <div className="flex items-center w-full md:w-auto">
                    <button onClick={handleFilterData} className="button-variant">Filter</button>
                </div>
            </div>
    )
}

