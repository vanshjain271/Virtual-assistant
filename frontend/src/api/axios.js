// frontend/src/api/axios.js
import axios from "axios";

export const API = axios.create({
  baseURL: "http://localhost:5050/api", // your backend base URL
  withCredentials: true,                // needed for cookies
});
