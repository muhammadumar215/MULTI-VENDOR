import React from "react";
import { stripeStatusConfig } from "../Configuration/StripeStatusConfig";
import { getFriendlyName,getDisableReasonMessage,getFriendlyError } from "../../../Shared/Utils/StripeHelper";
import { AlertTriangle, XCircle } from "lucide-react";

export const PayoutComponent = ({Data,handleAction}) => {
    const config = stripeStatusConfig[Data?.accountStatus] || stripeStatusConfig.NOT_CONNECTED;
    const Icon = config.icon;
    const currentlyDue = Data?.stripeRequirements?.[0]?.currentlyDue ?? [];
    const pastDue = Data?.stripeRequirements?.[0]?.pastDue ?? [];
    const stripeIssues = Data?.stripeIssues ?? [];
    

    return(
        <>
    <div className="flex gap-4 bt-2 py-4">
                    <span className="text-gray-700 text-lg md:text-xl font-bold">Status: </span>
                <div className={`${config.bg} py-1 px-2 flex justify-center items-center rounded-lg gap-2`}>
                    <div className="w-6 md:w-7 h-6 md:h-7 flex items-center justify-center bg-white rounded-full">
                        <Icon  className={`${config.iconColor} bg-white rounded-full w-5 md:w-6 h-5 md:h-6`}/>
                    </div>
                    <span className="text-white text-md md:text-lg font-semibold">{Data?.accountStatus || "NOT CONNECTED"}</span>
                    </div>
            </div>

            <div className="flex flex-col gap-3">
                
            {currentlyDue.map((r,_) => (
                <div key={r} className="flex items-start gap-3 bg-yellow-100 border border-yellow-300 p-2 md:p-3 rounded-lg">
                    <AlertTriangle className="text-yellow-600 w-5 md:w-6 md:h-6 mt-1"/>
                    <span className="text-yellow-800 font-medium">{getFriendlyName(r)} is required</span>
                </div>
            ))}

            {pastDue.map((r,_) => (
                <div key={r} className="flex items-start gap-3 bg-red-100 border border-red-300 p-2 md:p-3 rounded-lg">
                    <XCircle className="text-red-600 w-5 md:w-6 h-5 md:h-6 mt-1" />
                    <span className="text-red-800 font-semibold">{getFriendlyName(r)}</span>
                </div>
            ))}

            {Data?.stripeRequirements?.[0]?.disabledReason && 
                <div className="flex items-start gap-3 bg-red-100 border border-red-400 p-2 md:p-3 rounded-lg">
                    <XCircle className="text-red-700 w-5 md:w-6 h-5 md:h-6 mt-1" />
                    <span className="text-red-900 font-semibold">{getDisableReasonMessage(Data?.stripeRequirements?.[0]?.disabledReason)}</span>
                </div>
            }

            {stripeIssues.map((issues,index) => (
                <div key={index} className="flex items-start gap-3 bg-red-50 border border-red-200 p-2 md:p-3 rounded-lg">
                    <XCircle className="text-red-600 w-5 md:w-6 h-5 md:h-6 mt-1" />
                    <span className="text-gray-500 font-semibold">{getFriendlyError(issues)}</span>
                </div>
            ))}
             </div>


            <div className="flex flex-col gap-2 md:gap-4 items-start">
                <span className="text-gray-500 font-semibold mt-1 md:mt-2">{config.description}</span>
                <div className="w-full px-4">
                    <button onClick={() => handleAction(config.onAction)} className="button-variant">{config.buttonText}</button>
                    </div>
                </div>
                </>
    ) 
}