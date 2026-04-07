import api from "../../../Services/api";

export const fetchDashboardSummary = async() => {
    return await api.get('/seller/dashboard/summary');
}

export const sendAddProductData = async(formData) => {
    return await api.post('/seller/add-product',formData);
}

export const fetchActiveProducts = async () => {
    return await api.get('/seller/active-products');
}

export const getOneProduct = async (id) => {
    return await api.get(`/seller/getoneproduct/${id}`)
}

export const EditProductData = async (id,formdata) => {
    return await api.patch(`seller/edit-product/${id}`,formdata);
}

export const InActiveProduct = async (id) => {
    return await api.delete(`/seller/isactive/${id}`);
}

export const fetchSellerOrders = async (page,limit,startDate,endDate,orderStatus,paymentStatus) => {
    return await api.get('/seller/orders',{
        params: {page,limit,startDate,endDate,orderStatus,paymentStatus}
    });
}

export const fetchSellerSales = async (page, limit, startDate,endDate) => {
    return await api.get('/seller/sales',{
        params :{page, limit, startDate, endDate}
    });
}

export const createStripeAccountAndOnBoardingLink = async () => {
    return await api.post("/seller/stripe/createaccount");
}

export const fetchSellerStripeData = async () => {
    return await api.get('/seller/stripedata')
}

export const withDrawRequest = async () => {
    return await api.post('seller/payout/transfer')
}

export const deleteStripeAccount = async () => {
    return await api.post("/seller/stripe/inactive");
}

export const fetchPayouHistoryData = async (req,res) => {
    return api.get('/seller/payout/history');
}