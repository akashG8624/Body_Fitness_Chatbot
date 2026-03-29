import axios from "axios";

// Make sure the URL matches your Django backend
const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

// Add JWT token to every request automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("access");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export default API;