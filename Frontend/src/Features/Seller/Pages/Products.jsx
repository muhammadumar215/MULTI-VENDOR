import React, { useEffect, useState } from "react";
import { fetchActiveProducts } from "../Services/sellerServices";
import { Link } from "react-router-dom";

function Products(){
    const [products , setProducts] = useState([]);
    const [errors , setErrors] = useState(null); 

    useEffect ( () => {
        const loadProducts = async () => {
            try{
                const res = await fetchActiveProducts();
                setProducts(res.data?.activeProduct);
            }
            catch(err){
                console.log(err);
                const serverMessage = err.response?.data.message;
                setErrors(serverMessage);
            }
        }
        loadProducts();
    },[])
    return(
        <div>
            <div className="mt-6 mx-4">
            <span className="bg-white shadow-md text-gray-700 text-center font-semibold p-4 mt-6">YOUR PRODUCTS</span>
            </div>
           
            <div className="bg-white shadow-md m-4">
           {/*Header Section*/}
            <div className="grid grid-cols-1 md:grid-cols-[minmax(200px,1fr)_80px_100px_80px_80px_120px] bg-[#f1f1f1] mt-8 p-2">
                <span className="Header-Span">Products</span> 
                <span className="Header-Span">Price</span>
                <span className="Header-Span">Status</span>
                <span className="Header-Span">Stock</span>
                <span className="Header-Span">sold</span>
                <span className="Header-Span">Actions</span>
            </div>

            {/*Show the data*/}
            {products && products.length > 0? products.map((product) => ( 
            <div className="grid grid-cols-1 md:grid-cols-[minmax(200px,1fr)_80px_100px_80px_80px_120px] border-b-2 border-gray-300" key={product._id}>

                <div className="flex items-center gap-2 m-2">
                    <img  src={product?.images[0]?.url} alt="image" className="w-12 md:w-16 h-12 md:h-16 object-cover"/>
                    <h2 className="text-blue-700 font-bold">{product?.name}</h2>
                </div>

                <span className="Span-Products">{product?.basePrice}$</span>
                <span className="Span-Products">
                    <button>Active</button>
                    </span>
                <span className="Span-Products">{product?.variants[0]?.stock}</span>
                <span className="Span-Products">{product?.sold}</span>

                <div className="flex gap-4 items-center">
                    <Link to={`/seller/viewproduct/${product._id}`} className="Link-Products">View</Link>
                    <Link to={`/seller/editproduct/${product._id}`} className="Link-Products">Edit</Link>
                </div>
            </div>
            )) : <p>No Active Product</p>}
        </div>
        </div>
    )
}

export default Products;