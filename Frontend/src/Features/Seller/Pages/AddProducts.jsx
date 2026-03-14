import React,{useState, useEffect} from "react";
import {X , Upload} from 'lucide-react';
import { sendAddProductData } from "../Services/sellerServices";
import {useNavigate} from 'react-router-dom';

function AddProduct(){
    const [formData , setFormData] = useState({
        name:"",
        basePrice:"",
        description:"",
        category:"",
        images:[],
        variants:[]
    });
    const [preview ,setPreview] = useState([]);
    const [error,setError] = useState("");
    const navigate = useNavigate();

    const allowedCategories = ["home", "fashion", "electronics", "clothes", "shoes", "books"];

    const handleChange = (e) => {
        const {name , value} = e.target;
        setFormData(prev => ({  // Take the old form data.
            ...prev , [name]: value // copy the previous data and update the only one field. [name] dynamcic key.
        }));
    }

    const addVariant = () => {
        setFormData(prev => ({ // copy old variant and enter the new empty object.
            ...prev , variants:[...prev.variants, {
                color:"", size: "" , stock: "" , price: ""
            }]
        }))
    }

    const handleVariantChange = (index, field ,value) => {
        const updatedVariants = [...formData.variants];
        updatedVariants[index][field] = value;  //dynamic key
 

        setFormData(prev => ({
            ...prev, variants: updatedVariants
        }))
    }

    const removeVariant = (index) => {
        const variants = [...formData.variants];
        const updatedVariants = variants.filter((variant,idx) => idx !== index);

        setFormData(prev => ({
            ...prev , variants:updatedVariants
        }));
    }

    const handleImages = (e) => {
        setError("");
        const files = Array.from(e.target.files);
        if(files.length + preview.length > 6){
            setError("Maximum six images are allowed to upload");
            return;
        }
        const allowedTypes = ['image/png' , 'image/jpeg'];
        const validFiles = [];
        const previewURLS = [];
        files.forEach((file) => {
            if(allowedTypes.includes(file.type)){
                validFiles.push(file);
                previewURLS.push(URL.createObjectURL(file));
            }
            else{
                setError("Only jpeg, png and jpg types are allowed");
                return;
            }
        })
        setFormData(prev => ({
            ...prev , images: [...prev.images , ...validFiles]  //open the array, ...validFiles
        }));
        setPreview(prev => [...prev , ...previewURLS]); //open the array, ...previewURLS
    }

    const setAsMain = (index) => {
        const newImages = [...formData.images]; //copy the images
        const newPreviews = [...preview];
        [newImages[0],newImages[index]] = [newImages[index],newImages[0]];
        [newPreviews[0],newPreviews[index]] = [newPreviews[index],newPreviews[0]];

        setFormData(prev => ({
            ...prev , images:newImages
        }));

        setPreview(newPreviews);
    }

    const removeImage = (index) => {
        const previousImages = [...formData.images];
        const previousPreviews = [...preview];
        
        //clean from browser memory also it prevent memory leaks.
        URL.revokeObjectURL(previousPreviews[index]);

        const updatedImages =  previousImages.filter((_,idx) => idx !== index);
        const updatedPreviews = previousPreviews.filter((_,idx) => idx !== index);
       setFormData(prev => ({
        ...prev , images:updatedImages
       }));
       setPreview(updatedPreviews);

    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = new FormData();
        form.append("name",formData.name);
        form.append("description",formData.description);
        form.append("basePrice",formData.basePrice);
        form.append("category",formData.category);
        formData.images.forEach(img => form.append("images",img));
        form.append("variants",JSON.stringify(formData.variants));
        
        console.log(formData.images);


        try{
            console.log(formData.images);
            const res = await sendAddProductData(form);
            navigate('/products');
         }
         catch(err){
            console.log(err);
            const serverError = err?.response?.data.message;
            setError(serverError);
         }
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white shadow-lg m-6 rounded py-4">
                
            <label htmlFor="pname" className="md:col-span-1 label-addProduct">Product Name: </label>
            <input className="w-full max-w-xl md:col-span-3 input-addProduct"
                id="pname"
                type="text"
                name="name"  // name must match the key in formdata.
                value={formData.name}
                placeholder="Product Name"
                onChange={handleChange}  />
                   
                
       
            <label htmlFor="description" className="md:col-span-1 label-addProduct">Description: </label>
            <textarea className="w-full max-w-xl md:col-span-3 input-addProduct"
                id="description" 
                name="description"
                value={formData.description}
                placeholder="description"
                rows={5}
                cols={10}
                onChange={handleChange} />
          

    
            <label htmlFor="basePrice"  className="md:col-span-1 label-addProduct">Base Price: </label>
            <input  className="w-full max-w-xl md:col-span-3 input-addProduct"
              id="basePrice"
              type="number"
              name="basePrice"
              value={formData.basePrice}
              placeholder="Base Price"
              onChange={handleChange}  />
     

            <label htmlFor="category" className="md:col-span-1 label-addProduct">Category: </label>

            <select id="category" name="category" value={formData.category} onChange={handleChange}
             className="input-addProduct">

                <option value="">Select Category</option>

                {allowedCategories.map((cat) => (
                    <option key={cat} value={cat}>
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </option>
                ))}

            </select>  
            </div>
           
           {/*Second Box*/}
           <div className="bg-white shadow-lg m-6">

            <h2 className="text-gray-700 font-semibold m-2">Product Variants</h2>

             <div className="bg-white shadow-lg m-6">
            <div className="hidden md:grid md:grid-cols-4 bg-[rgb(231,233,235)] p-2 md:justify-items-center">
                <span className="heading-variant">Color</span>
                <span className="heading-variant">Size</span>
                <span className="heading-variant">Stock</span>
                <span className="heading-variant">Price</span>
            </div>

            {formData.variants.map((variant, index) => (
                <div key={index}  className="grid grid-cols-1 border-b-2 border-gray-300 my-2 md:grid-cols-4 md:justify-items-center md:relative gap-2 p-2">
                    <input className="input-variant"
                      type="text"
                      value={variant.color}
                      placeholder="Color"
                      onChange={(e) => handleVariantChange(index, "color", e.target.value)} />

                    <input className="input-variant"
                      type="text"
                      value={variant.size}
                      placeholder="Size"
                      onChange={(e) => handleVariantChange(index, "size", e.target.value)} />

                    <input className="input-variant"
                      type="number"
                      value={variant.stock}
                      placeholder="Stock"
                      onChange={(e) => handleVariantChange(index, "stock", e.target.value)} />

                    <input className="input-variant"
                      type="number"
                      value={variant.price}
                      placeholder="price"
                      onChange={(e) => handleVariantChange(index, "price", e.target.value)} />

                    <X onClick={() => removeVariant(index)}  className="hover:bg-red-100 text-red-500 transition cursor-pointer"/>
                </div>
            ))}
            </div>

        <button className="button-variant" type="button" onClick={addVariant}>Add Vriant</button>
          </div>

        {/*Image-section*/}
          <div className="bg-white shadow-md m-6">
            <h2 className="text-gray-700 font-semibold m-2">Product Images</h2>

        {/*Preview Main Image and thumbnails*/}
          
        {preview.length > 0 && (
            <div className="flex flex-wrap gap-2">
            {/* MAIN IMAGE */}
            <div className="relative w-full h-full sm:w-2/3 md:w-1/5 aspect-square mx-2">
            <img src={preview[0]} alt="main" className="w-full h-full object-contain" />
            <X onClick={() => removeImage(0)} className="absolute top-0 right-0 hover:bg-red-100 text-red-500 transition cursor-pointer"/>
                </div>

            {/* THUMBNAILS */}
                {preview.slice(1).map((img, index) => (
                    <div  key={index} className="relative w-20 sm:w-24 md:28 h-20 sm:h-24 md:28">

                    <img src={img} alt="thumb" onClick={() => setAsMain(index+1)}
                     className="w-full h-full object-contain cursor-pointer sm:my-6" />

                    <X onClick={() => removeImage(index+1)} className="absolute top-0 right-0 hover:bg-red-100 text-red-500 transition cursor-pointer" />
                   </div>
            ))}
            </div>
        )}
        
            <input
              type="file"
              id="productImages"
              className="hidden"
              onChange={handleImages}  multiple/>

            <label htmlFor="productImages" className="button-variant my-2 items-center inline-flex gap-2 cursor-pointer">
                <Upload />
                Add Images</label>
            {error && <p className="text-red-500 text-center font-semibold">{error}</p>}
          </div>
          <button type="submit" className="button-variant">Submit</button>
            </form>
        </div>
    )
}

export default AddProduct;

/*What [name] does
Square brackets [ ] tell JavaScript:
Use the value inside the variable name as the key.
Because in JavaScript:
. (dot) is used for fixed property name
[] (brackets) are used for dynamic values / variables.
 Inside a <form>, a <button> without type is automatically: TYPE SUBMIT 
 In JS, destructuring assignment requires square brackets [...] on both sides when swapping:*/
  
  

  
  
  