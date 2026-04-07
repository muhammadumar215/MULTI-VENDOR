import React from "react";

export function OrderFilterComponent({ Filter, handleFilterData }) {
  return (
    <div className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap justify-center items-center items-stretch mt-4 mx-4 gap-8">

      {Filter.map((filter, index) => (
        <div key={index} className="bg-white shadow-md p-4 w-full md:w-[45%] lg:w-auto">
       

          <label className="text-gray-700 font-semibold"> {filter.label}: </label>

          {/* DATE */}
          {filter.type === "date" && (
            <input
              type="date"
              value={filter.value}
              onChange={(e) => filter.onChange(e.target.value)} />
          )}

          {/* SELECT */}
          {filter.type === "select" && (
            <select value={filter.value} onChange={(e) => filter.onChange(e.target.value)}>

              <option value="">Select {filter.label} </option>

              {filter.options.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          )}
        </div>
      ))}

      {/* BUTTON OUTSIDE LOOP ✅ */}
      <div className="flex items-center w-full md:w-auto">
        <button onClick={handleFilterData} className="button-variant">
          Filter
        </button>
      </div>
    </div>
  );
}
