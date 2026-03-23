import React from "react";
import { data } from "react-router-dom";

export function Pagination({currentPage,totalPages,setCurrentPage}){
    const getPageNumbers = () => {
        let Pages = [];
        const dalta = 2;
        for(let i = 1; i <= totalPages; i++){
            if(i === 1 || i === totalPages || (i >= currentPage-dalta && i <= currentPage-dalta)){
                Pages.push(i);
            }
            else if(Pages[Pages.length-1] !== "..."){
                Pages.push("...");
            }   
        }
        return Pages;
    }
    const pages = getPageNumbers();
    return( 
          <div className="flex justify-center items-center mt-6 gap-4 w-full md-w-auto">
            <button className="button-variant" onClick={() => setCurrentPage(currentPage-1)} disabled={currentPage === 1}>Prev</button>

            {pages.map((page,index) => 
                page === "..."?
                    <span>...</span>
                :<button key={index} disabled={page === currentPage}
                    className={`px-3 py-1 rounded ${page === currentPage? "bg-blue-600 text-white font-bold" :"bg-gray-200 text-gray-700"}`}>
                        {page}
                    </button>)}

            <button onClick={() => setCurrentPage(currentPage+1)} disabled={currentPage === totalPages} className="button-variant">Next</button>
        </div>
    )
}