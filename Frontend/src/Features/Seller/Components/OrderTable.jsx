import React from "react";
import {Link} from 'react-router-dom';

export function OrderTableComponent({orders}){
    return(
         <div className="bg-white shadow-md m-4">
           {/*Header Section*/}
            <div className="grid grid-cols-1 md:grid-cols-[minmax(200px,1fr)_100px_150px_150px_100px] bg-[#f1f1f1] mt-8 p-2">
                <span className="Header-Span">Name</span> 
                <span className="Header-Span">Amount</span>
                <span className="Header-Span">Order Status</span>
                <span className="Header-Span">Payment Status</span>
                <span className="Header-Span">Actions</span>
            </div>

            {/*Show the data*/}
            {orders?.newOrders?.length > 0? orders.newOrders.map((order) => ( 
            <div className="grid grid-cols-1 md:grid-cols-[minmax(200px,1fr)_100px_150px_150px_100px] border-b-2 border-gray-300 p-1" key={order._id}>

                <span className="Span-Products">{order?.customer?.username}</span>
                <span className="Span-Products">{order?.totalAmount}</span>
                <span className="Span-Products">{order?.orderStatus}</span>
                <span className="Span-Products">{order?.paymentStatus}</span>
                <Link to={`/seller/viewproduct/${order._id}`} className="Link-Products">View</Link>

                </div>
            )) : <span className="flex justify-center text-gray-800 font-bold p-2">No Order</span>}
        </div>
    )
}
