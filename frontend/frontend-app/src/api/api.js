import axios from "axios";

// Central Axios instance for the app
// Configure your API base URL and auth token here.
// For Vite, set VITE_API_BASE_URL in your .env, e.g.:
// VITE_API_BASE_URL=https://api.example.com

const api = axios.create({
  baseURL: "/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false,
});

// Attach Authorization header if a token exists (customize token source as needed)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
