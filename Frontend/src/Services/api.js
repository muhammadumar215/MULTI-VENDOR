import axios from 'axios';;
import { refreshToken } from '../Features/Auth/AuthService';


export let accessToken = null;

export const setAccessToken = (token) => {
    accessToken = token;
}

const api = axios.create({
    baseURL:'http://localhost:5000',
    withCredentials:true
});

api.interceptors.request.use((config) => {
    if(accessToken){
        config.headers['Authorization'] = `Bearer ${accessToken}`;
    }
    return config;
});

api.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config; // this contain the original request that is fail.

        if(originalRequest.url.includes('/refresh-token')){
            return Promise.reject(error);
        }

        if(originalRequest.status === 401 && !originalRequest._Retry){

            originalRequest._Retry = false;

            try{
            const res = await refreshToken();
            accessToken = res.data?.accessToken;
            }
            catch(err){
                return {success:false,message:err.response.data.message};
            }

            originalRequest.headers['Authorization'] = `Bearer ${accessToken}`;
            return api(originalRequest);
        }

        return Promise.reject(error);
    }
)


export default api;