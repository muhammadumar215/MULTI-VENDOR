export const initialState = {
    name:"",
    description:"",
    basePrice:"",
    category:"",
    variants:[],
    images:[],
    deleteImages:[],
    newImages:[]
}


export function reducer(state,action){
    switch(action.type){
        case "SET_PRODUCT_DATA" :
            return{
                ...state,
                ...action.payload  //this merge the object.
            }

        case "SET_PRODUCT" :
            return{
                ...state , [action.field]: action.value 
            };

        case "UPDATE_VARIANT" :
            return{
                ...state,
                variants: state.variants.map((variant,i) => (
                    i === action.index? {...variant, [action.field]: action.value}
                    :variant 
                ))
            }

        case "REMOVE_VARIANT" :
            return{
                ...state,
                variants:state.variants.filter((_,index) => index !== action.index)
            }
        
        case "ADD_VARIANT" :
            return{
                ...state,
                variants: [...state.variants , action.payload]
            }
        case "REMOVE_IMAGE" :
            return{
                ...state,
                images: state.images.filter((_,i) => i !== action.index)
            }
        case "ADD_NEW_IMAGES" :
            return{
                ...state,
                newImages:[...state.newImages , ...action.payload]
            }

        case "SET_IMAGE_MAIN" :
            return{
                ...state,
                images: [action.payload]
            }
    }
}