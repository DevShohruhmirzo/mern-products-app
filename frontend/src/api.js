
import axios from "axios"

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || (import.meta.env.PROD ? "https://mern-products-api-m6r0.onrender.com/api" : "http://localhost:5000/api")
})

export const getProducts = ()=> api.get("/products")

