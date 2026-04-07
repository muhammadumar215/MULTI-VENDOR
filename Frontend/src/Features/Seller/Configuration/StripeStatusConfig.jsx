import React from "react";
import {X,AlertTriangle,Check} from 'lucide-react';
export const stripeStatusConfig = {
    ACTIVE:{
        title:"Setup Complete!",
        bg:"bg-green-500",
        icon: Check,
        iconColor: "text-green-500",
        onAction:null,
        description:"Your account is Active, and ready to receive payments",
        descriptionColor: "text-green-600",
        payouts:{
            buttonText: null
        },
        return:{
            buttonText:"Go To Dashboard"
        }
    },
    RESTRICTED:{
        title:"Action Required!",
        bg:"bg-orange-500",
        icon:AlertTriangle,
        iconColor: "text-orange-600",
        buttonText:"Fix Required Issues",
        description: "Your account has restricted, please resolve the issues",
        descriptionColor:"text-orange-700",
        onAction: "onboarding"
    },
    REJECTED:{
        title:"Account Not Approved",
        bg:"bg-red-500",
        icon:X,
        iconColor:"text-red-600",
        buttonText:"Contact Support",
        onAction:"onboarding",
        description:"Your account is Suspended!",
        descriptionColor:"text-red-700"
    },
    INCOMPLETE:{
        title:"More Information Required",
        bg:"bg-yellow-500",
        icon:AlertTriangle,
        iconColor:"text-yellow-600",
        buttonText:"Complete Your OnBoarding!",
        onAction: "onboarding",
        description: 'Complete your Stripe onboarding to start receiving payments',
        descriptionColor:"text-yellow-600"
    },
    NOT_CONNECTED:{
        title:"Setting Up Your Account!",
        bg:"bg-red-500",
        icon:X,
        iconColor:"text-red-600",
        buttonText: "Connect To Stripe",
        onAction: "onboarding",
        description:"Connect your Stripe account to receive payouts from your sales",
        descriptionColor:"text-red-600"
    },
    ON_BOARDING:{
        title:"Setting Up Your Account",
        bg:"bg-yellow-500",
        icon:AlertTriangle,
        iconColor:"text-yellow-600",
        buttonText: "Complete Your OnBoarding",
        onAction: "onboarding",
        description: 'Complete your Stripe onboarding to start receiving payments',
        descriptionColor:"text-yellow-600"
    },
}