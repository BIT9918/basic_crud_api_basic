//Api Set Up
import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api", // jab yk url bos laravel hx api pi kroy for api.php
  /* 
  Example
  http://127.0.0.1:8000/api/products
  */
  headers: {
    "Content-Type": "application/json" /*Json response*/,
  },
  withCredentials: true,
});

export default api;
