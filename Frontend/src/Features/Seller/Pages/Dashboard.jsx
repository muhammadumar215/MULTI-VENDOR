import React,{useEffect, useState} from 'react';
import { fetchDashboardSummary } from '../Services/sellerServices';
import {DollarSign,ShoppingCart, Package} from 'lucide-react';
import { DashboardCard } from '../Components/Dashboardcard';

function Dashboard(){
    const[summary, setSummary] = useState(null);
    const [error , setError] = useState(null);

    useEffect (() => {
        const fetchSummary = async () => {
            try{
                const res = await fetchDashboardSummary();
                setSummary(res.data);
            }
            catch(err){
                console.log(err);
                const serverError = err.response?.data.message;
            }
        }
        fetchSummary();
    },[]);

  return (
    <div>
  <div className="grid grid-cols-1 mt-4 gap-2 mx-4 sm:grid-cols-2 sm:mx-6 sm:gap-6 lg:grid-cols-3 ">
    <DashboardCard icon={ShoppingCart} title="Total Orders" value={summary?.totalOrders || 0} color='bg-blue-500' />
    <DashboardCard icon={Package} title="Total Products" value={summary?.sellerProducts.length || 0} color='bg-green-500' />
    <DashboardCard icon={DollarSign} title="Total Revenue" value={25} color='bg-yellow-500' />
  </div>

   <div className='bg-white shadow-md rounder-lg mx-6'>
    <h2 className='text-gray-500 font-bold py-4 mt-4 pl-4 md:text-2xl md:pl-4'>Recent Orders</h2>
   </div>

   <div className='bg-white shadow-md rounded-lg mx-4 mt-6 sm:mx-6'>

   <div className='grid grid-cols-1 gap-2 p-2 sm:grid-cols-[1fr_1fr_1fr]  sm:p-4 bg-[rgb(231,233,235)]'>
    <span className='text-gray-500 font-medium text-sm sm:text-xl'>Name</span>
    <span className='text-gray-500 font-medium text-sm sm:text-xl'>Amount</span>
    <span className='text-gray-500 font-medium text-sm sm:text-xl'>Status</span>
   </div>

   {summary && summary.newOrders?.length > 0 ? (
    summary.newOrders.map(order => (
    <div className='grid grid-cols-1 gap-2 p-2 sm:grid-cols-[1fr_1fr_1fr] sm:p-2 border-b-2 border-gray-300' key={order._id}>
        <span>{order?.customer?.username}</span>
        <span>${order?.totalAmount}</span>
        <span>{order?.orderStatus}</span> 
            </div>
    ))) : <p className='text-green-500 font-bold p-2 text-sm text-center sm:text-xl'>NO ORDER IS EXIST</p> }
    </div>
    </div>
  )
}

export default Dashboard;

//npm install lucide-react
