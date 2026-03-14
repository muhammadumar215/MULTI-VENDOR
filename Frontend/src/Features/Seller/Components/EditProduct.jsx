import {X} from 'lucide-react';
import React from "react";

export function VariatRow({variant, index, HandleVariantChange , HandleRemoveVariant}){
    return(
        <div className="grid grid-cols-1 border-b-2 border-gray-300 my-2 md:grid-cols-4 md:justify-items-center md:relative gap-2 p-2">
            <input className="input-variant"
              name="color"
              placeholder="color"
              value={variant.color}
              onChange={(e) => HandleVariantChange(index,"color", e.target.value)} />

            <input className="input-variant"
              name="size"
              placeholder="size"
              value={variant.size}
              onChange={(e) => HandleVariantChange(index, "size" , e.target.value)} /> 

            <input className="input-variant"
              name="stock"
              placeholder="stock"
              value={variant.stock}
              onChange={(e) => HandleVariantChange(index , "stock" , e.target.value)} /> 

            <input className="input-variant"
              name="price"
              placeholder="price"
              value={variant.price}
              onChange={(e) => HandleVariantChange(index , "price" , e.target.value)} /> 

            <X onClick={() => HandleRemoveVariant(index)} className="hover:bg-red-100 text-red-500 transition cursor-pointer"/> 
        </div>
    )
}

/*
React does NOT pass props like separate arguments.
React always sends ONE object called props.

props = {
  variant: {...},
  index: 0,
  HandleVariantChange: fn,
  HandleRemoveVariant: fn
}

Then we extract them.

*/