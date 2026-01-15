import axios from "axios";

//const BASE_URL = "http://localhost:5000/api";
const BASE_URL = "/medical-system/api"
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // ✅ allow cookies / auth headers
});




//  Add token to every request
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // Get token from localStorage and attach
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; // Attach it
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
