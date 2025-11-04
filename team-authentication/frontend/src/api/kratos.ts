import axios from "axios";

export const kratos = axios.create({
    baseURL: import.meta.env.VITE_KRATOS_API,
    withCredentials: true, 
    headers: {
        Accept: "application/json",
    },
});
