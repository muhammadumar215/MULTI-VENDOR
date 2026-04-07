import React,{useState,useEffect,useMemo} from "react";
import {useParams} from 'react-router-dom';
import { getOneProduct } from "../Services/sellerServices";
import { ProductDetailComponent } from "../Components/ProductView";
import { InActiveProduct } from "../Services/sellerServices";

function View(){
    const [productData, setProductData] = useState({
        name:"",
        basePrice:"",
        description:"",
        category:"",
        variants:[],
        images:[]
    });
    const [mainIndex, setMainIndex] = useState(0);
    const [selectedVariant , setSelectedVariant] = useState(null);
    const [selectedColor , setSelectedColor] = useState(null);
    const [selectedSize , setSelectedSize] = useState(null);
    const [price ,setPrice] = useState(null);
    const [stock , setStock] = useState(null);
    const [confirmation , setConfirmation] = useState(false);

    const variantsColors = useMemo( () => {
        return [...new Set(productData?.variants?.map(v => v.color))]
    },[productData?.variants]);

    const {id} = useParams();

    useEffect( () => {
        const fetchProductData = async () => {
            const res = await getOneProduct(id);
            setProductData(res.data.product)
        }
        fetchProductData();
    },[id]);

    const getSizesOfThisColor = (selectedColour) => {
        const selectedVariant = productData?.variants?.filter((v,_) => v.color === selectedColour);
        setSelectedVariant(selectedVariant);
        setSelectedColor(selectedColour);
        setSelectedSize(null);
        setPrice(null);
        setStock(null);
    }

    const getPriceAndStock = (selectedVariant) => {
        //const variant = productData?.variants?.filter((v) => v._id === selectedVariant._id);
        setPrice(selectedVariant.price);
        setStock(selectedVariant.stock);
        setSelectedSize(selectedVariant.size);
    }

    const HandleInActive = async () => {
        setConfirmation(false);
        try{
            const res = await InActiveProduct(id);
        }
        catch(err){
            console.log(err);
        }
    }
    return( 
        <div className="container mx-auto my-8">
            <div className="grid grid-cols-2">
            {/*Image Gallery*/}
            <div className="flex flex-wrap gap-8 mt-8">

            {/*Thumbnails*/}
            <div className="flex flex-col gap-6 ml-6 mt-4">

                {productData.images?.length > 0 &&
                    productData.images?.map((img,index) =>

                    <div key={index} className="w-16 h-16 border rounded overflow-hidden">

                        <img src={img.url} alt="img" onClick={() => setMainIndex(productData?.images?.indexOf(img))} className="w-full h-full object-cover cursor-pointer"/>

                        </div>)}

                        </div>
                   {/*Main Image*/}
                 <div className="flex mt-4 h-96 w-96">
                    {productData.images?.[mainIndex]?.url &&
                    <img src={productData.images[mainIndex].url} className="h-full w-full object-contain cursor-pointer"/>
                    }
                </div>

            </div>

            {/*Product Detail*/}
            <div className="flex flex-col flex-wrap gap-8 mt-8">

                <span className="text-4xl font-bold text-gray-700">{productData?.name}</span>
                
                <ProductDetailComponent heading={"Base Price"} value={productData?.basePrice}/>
                <ProductDetailComponent heading={"Category"} value={productData?.category.toUpperCase()} />
                <ProductDetailComponent  heading={"Description"} value={productData?.description}/>

                <div className="grid grid-cols-2 border-b-2 border-gray-300"> 
                    <span className="text-gray-600 font-semibold text-lg">Color: </span>

                    <div className="flex gap-2">
                        {variantsColors.length > 0 && 
                            variantsColors.map((color,index) =>
                                <button key={index} className={`${selectedColor === color ? "text-green-700 font-bold" : ""}`} 
                                    onClick={() => getSizesOfThisColor(color)}>{color}</button>   
                        )}
                    </div>

                </div>

                {selectedVariant?.length > 0 &&
                    <div className="grid grid-cols-2 border-b-2 border-gray-300">
                        <span className="text-gray-600 font-semibold text-lg">Size: </span>
                        <div className="flex gap-2">
                            {selectedVariant.map((variant,index) =>
                                <button key={index} className={`${variant.size === selectedSize ? "text-green-700 font-bold" :""}`} 
                                    onClick={() => getPriceAndStock(variant)}>{variant.size}</button>
                                )}
                        </div>
                    </div>
                }

                {price !== null &&  <ProductDetailComponent heading={"Price"} value={price}/>}
                {stock !== null &&  <ProductDetailComponent heading={"Stock"} value={stock}/>}
                
            </div>
            </div>

            <div className="flex justify-center">
                <button onClick={() => setConfirmation(true)} className="button-variant">Delete</button>
            </div>

            {confirmation &&
            <div className="flex fixed inset-0 items-center justify-center bg-black bg-opacity-60">
                <div className="bg-white shadow-xl w-full max-w-md rounded p-4">

                    <span className="">Are you sure you want to delete this? </span>

                     <div className="flex justify-end gap-4 mt-6">
                            <button onClick={() => setConfirmation(false)}  className="px-4 py-2 border rounded-md text-gray-700 hover:bg-gray-100">Cancell</button>
                            <button onClick={HandleInActive} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Ok</button>
                        </div>

                    </div>
                </div>} 
        </div>
    )
}

export default View;
