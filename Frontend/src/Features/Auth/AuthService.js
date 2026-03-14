import api from "../../Services/api";

export const signup = async (data) => {
    return await api.post('/auth/registration', data);
}

export const login = async (data) => {
   return await api.post('/auth/login', data);
}

export const refreshToken = async () => {
    return await api.post('refresh-token');
}

export const getCurrentUser = async () => {
   return await api.get('/auth/currentuser');
}


export const logout = async () => {
    return await api.post('/auth/logout');
}

