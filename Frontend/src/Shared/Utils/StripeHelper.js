export const getFriendlyName = (requirement) => {
    const friendlyName = {
        'external_account': 'Bank Account',
        'individual.id_number': 'Tax ID / SSN',
        'individual.dob.day': 'Date of Birth',
        'individual.verification.document': 'ID Document',
        'tos_acceptance.date': 'Terms of Service Agreement',
        'business_profile.url': 'Business Website',
        'individual.address.line1': 'Street Address',
        'individual.email': 'Email Address',
        'individual.phone': 'Phone Number',
        'company.name': 'Company Name'
    }

    return friendlyName[requirement] || requirement.replace(/\./g , "-").replace(/\_/g , " ")
}

export const getFriendlyError = (error) => {
    const friendlyError = {
        'verification_failed_id_number': 'We couldn\'t verify your tax ID. Please check and try again.',
        'verification_document_failed_copy': 'The document image wasn\'t clear enough. Please upload a clearer photo.',
        'verification_failed_other': 'We need additional information to verify your account.',
        'verification_failed_address_match': 'The address doesn\'t match our records. Please verify your address.'
     };

     return friendlyError[error.code] || error.reason || "SomeThing need your attention"
    }

export const getDisableReasonMessage = (reason) => { 
    const messages = {
        'requirements.past_due': 'Your account is limited due to missing information',
        'rejected.fraud': 'Account disabled due to policy violation',
        'rejected.terms_of_service': 'Account disabled due to Terms of Service violation',
        'rejected.listed': 'Account suspended',
        'under_review': 'Account under review',
        'other': 'Your account is under review. Please check your Stripe dashboard or contact support.'
    }
        return messages[reason] || reason; 
    }