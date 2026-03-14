import React,{useReducer,useEffect, useState} from "react";
import {initialState , reducer} from '../Reducer/EditProductReducer';
import { VariatRow } from "../Components/EditProduct";
import { EditProductData , getOneProduct } from "../Services/sellerServices";
import { useParams,useNavigate } from "react-router-dom";
import { Upload, X } from "lucide-react";

function EditProduct(){
    const [state , dispatch] = useReducer(reducer , initialState);
    const [preview , setPreview] = useState([]);
    const [showConfirm , setShowConfirm] = useState(false);
    const allowedCategories = ["home", "fashion", "electronics", "clothes", "shoes", "books"];
    const {id} = useParams();
    const navigate = useNavigate();

    useEffect (() => {
        const editProduct = async () => {
            try{
                const res = await getOneProduct(id);
                dispatch({
                    type:"SET_PRODUCT_DATA",
                    payload:res.data.product
                })
                const previews = res?.data?.product?.images.map((img) => ({
                    url:img.url,
                    publicId:img.publicId
                }));
                setPreview(previews);
            }
            catch(err){
                console.log(err);
            }
        }
        editProduct();
    },[]);

    const HandleChange = (e) => {
        const {name,value} = e.target;
        dispatch({
            type:"SET_PRODUCT",
            field:name,
            value
        })
    }

    const HandleVariantChange = (index,field,value) => {
        dispatch({
            type:"UPDATE_VARIANT",
            index:index,
            field:field,
            value:value
        })
    }

    const HandleRemoveVariant = (index) => {
        dispatch({
            type:"REMOVE_VARIANT",
            index:index
        })
    }

    const HandleAddVariant = () => {
        dispatch({
            type:"ADD_VARIANT",
            payload:{
                color:"",
                size:"",
                stock:"",
                price:""
            }
        })
    }

    const HandleAddImages = (e) => {
        const files = Array.from(e.target.files);
        if(files.length + preview.length > 6){
            setError("Maximum six images are allowed to upload");
            return;
        }
        const allowedTypes = ['image/png' , 'image/jpeg'];
        const validFiles = [];
        const newPreviews = [];
        files.forEach((file) => {
            if(allowedTypes.includes(file.type)){
                validFiles.push(file);
                newPreviews.push({url:URL.createObjectURL(file) ,file});
            }
            else{
                setError("Only jpeg, png and jpg types are allowed");
                return;
            }
        })
        setPreview(prev => [...prev , ...newPreviews]); //open the array, ...previewURLS
        dispatch({
            type:"ADD_NEW_IMAGES",
            payload:validFiles
        })
    }

    const HandleRemoveImages = (index) =>  {
        const removedImage = preview[index];
        if(removedImage.publicId){
            state.deleteImages.push(removedImage.publicId);
        }
        const previousPreviews = [...preview]; 
        const updatedPreviews = previousPreviews.filter((_,i) => i !== index);
        setPreview(updatedPreviews);
        dispatch({
            type:"REMOVE_IMAGE",
            index:index
        })
    }

    const setAsMain = (index) => {
        const newImages = [...state.images];
        const newPreviews = [...preview];
        [newImages[0],newImages[index]] = [newImages[index],newImages[0]];
        [newPreviews[0],newPreviews[index]] = [newPreviews[index],newPreviews[0]];

        setPreview(newPreviews);

        dispatch({
            type:"SET_IMAGE_MAIN",
            payload:newImages
        })
    }
    
    const HandleEditFormData = async (e) => {
        e.preventDefault();
        setShowConfirm(false);
        const formData = new FormData();
        formData.append("name",state.name);
        formData.append("description",state.description);
        formData.append("basePrice",state.basePrice);
        formData.append("category",state.category);
        formData.append("variants",JSON.stringify(state.variants));
        formData.append("deleteImages",JSON.stringify(state.deleteImages));
        state.newImages.forEach((img) => formData.append("images",img));
        try{
            console.log("i am running")
            const res = await EditProductData(id,formData);
            navigate('/seller/viewproduct');
        }
        catch(err){
            console.log(err);
        }
    }

    return(
        <div>
            <form onSubmit={HandleEditFormData}>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white shadow-lg m-6 rounded py-4">

                <label htmlFor="name" className="md:col-span-1 label-addProduct">Product Name: </label>
                <input className="w-full max-w-xl md:col-span-3 input-addProduct"
                  name="name"
                  value={state?.name}
                  id="name"
                  onChange={HandleChange} />

                <label htmlFor="description" className="md:col-span-1 label-addProduct">Description: </label>
                <textarea className="w-full max-w-xl md:col-span-3 input-addProduct"
                  name="description"
                  value={state?.description}
                  id="description"
                  rows={5}
                  cols={10}
                  onChange={HandleChange} />

                <label htmlFor="baseprice" className="md:col-span-1 label-addProduct">Base Price: </label>
                <input className="w-full max-w-xl md:col-span-3 input-addProduct"
                  name="basePrice"
                  value={state?.basePrice}
                  id="baseprice"
                  onChange={HandleChange} />

                <label htmlFor="category" className="md:col-span-1 label-addProduct">Category: </label>
                <select name="category" id="category" value={state?.category} onChange={HandleChange} className="input-addProduct"> 
                    <option value="">Select Category</option>
                    {allowedCategories.map((category) => (
                        <option key={category} value={category}>
                            {category.charAt(0).toUpperCase() + category.slice(1)}
                        </option>
                    ))}
                </select>

                </div>
                
                {/*Second Section*/}
                <div className="bg-white shadow-lg m-6 rounded">
                    
                <h2 className="text-gray-700 font-semibold m-2">Product Variants</h2>
                    
                <div className="bg-white shadow-lg m-6">

                    <div className="hidden md:grid md:grid-cols-4 bg-[rgb(231,233,235)] p-2 md:justify-items-center">
                        <span className="heading-variant">Color</span>
                        <span className="heading-variant">Size</span>
                        <span className="heading-variant">Stock</span>
                        <span className="heading-variant">Price</span>
                        </div>

                    {state && state.variants?.map((variant,index) => (
                        <VariatRow
                          key={index}
                          variant={variant}
                          index={index}
                          HandleVariantChange={HandleVariantChange}
                          HandleRemoveVariant={HandleRemoveVariant} />
                    ))}
                    </div>

                     <div className="flex justify-center">
                     <button type="button" className="button-variant" onClick={HandleAddVariant}>Add Variant</button>
                     </div>
                </div>

                {/*Image-section*/}
                <div className="bg-white shadow-md m-6">
                    <h2 className="text-gray-700 font-semibold m-2">Product Images</h2>
                    
                    {/*Preview Main Image and thumbnails*/}
                    
                {preview && preview?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                    {/* MAIN IMAGE */}
                    
                    <div className="relative w-full h-full sm:w-2/3 md:w-1/5 aspect-square mx-2">
                    
                    <img src={preview[0].url} alt="main" className="w-full h-full object-contain" />
                    <X onClick={() => HandleRemoveImages(0)} className="absolute top-0 right-0 hover:bg-red-100 text-red-500 transition cursor-pointer"/>

                    </div>

            {/* THUMBNAILS */}
                {preview?.slice(1).map((img, index) => (
                    <div  key={index} className="relative w-20 sm:w-24 md:28 h-20 sm:h-24 md:28">

                    <img src={img.url} alt="thumb" onClick={() => setAsMain(index+1)} 
                     className="w-full h-full object-contain cursor-pointer sm:my-6" />

                    <X onClick={() => HandleRemoveImages(index+1)} className="absolute top-0 right-0 hover:bg-red-100 text-red-500 transition cursor-pointer" />
                   </div>
            ))}
            </div>
        )}
                    <input 
                      type="file"
                      className="hidden"
                      id="images"
                      onChange={HandleAddImages} multiple />

                    <label htmlFor="images" className="button-variant my-2 items-center inline-flex gap-2 cursor-pointer">
                        <Upload />
                        Add Image</label>
                </div>
                <div className="flex justify-center">
                    <button type="button" onClick={() => setShowConfirm(true)} className="button-variant">SUBMIT</button>
                </div>

                    {showConfirm && 
                  <div className="flex fixed inset-0 items-center justify-center bg-black bg-opacity-60">
                    <div className="bg-white shadow-xl w-full max-w-md h-auto rounded p-4">
                        <h2>Are you sure you want to edit this?</h2>

                        <div className="flex justify-end gap-4 mt-6">
                            <button onClick={() => setShowConfirm(false)}  className="px-4 py-2 border rounded-md text-gray-700 hover:bg-gray-100">Cancell</button>
                            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Ok</button>

                        </div>
                    </div>
                  </div>
                }
            </form>
        </div>
    )
}

export default EditProduct;
