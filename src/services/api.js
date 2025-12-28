import axios from "axios";

const api = axios.create({
  baseURL: `${process.env.REACT_APP_BACKEND_URL}/api`, // Proxy to backend
  withCredentials: true, // ⬅️ crucial for cookies
});

export default api;
