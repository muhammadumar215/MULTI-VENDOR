import React from "react";

export const getDateRange = (preset) => {
    let startDate , endDate;
    let today = new Date();
    switch(preset){
        case "Today" :
            startDate = new Date(today);
            endDate = new Date(today);
            break;

        case "Current Week":
            const firstDayOfWeek = today.getDate() - today.getDay();
            startDate = today.setDate(firstDayOfWeek);
            endDate = new Date();
            break;

        case "Last Week" :
            startDate = new Date(today.getDate() - today.getDay() -7);
            endDate = new Date(today.getDate() - today.getDay() - 1);
            break

        case "Current Month" :
            startDate = new Date(today.getFullYear(), today.getMonth(), 1);
            endDate = new Date(today.getFullYear(), today.getMonth+1 , 0);
            break;

        case "Last Month" :
            startDate = new Date(today.getFullYear(), today.getMonth-1 , 1);
            endDate = new Date(today.getFullYear(), today.getMonth() , 0);
            break;
        default :
        "Un-Handled Format"
        break;
    }
     return {startDate,endDate};
}