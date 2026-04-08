import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:2026/api"  // ✅ FIXED: correct port + /api prefix
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  
  return req;
});

// Add response interceptor for 401 handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("username");
      localStorage.removeItem("role");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default API;