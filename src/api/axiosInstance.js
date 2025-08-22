// import axiosInstance from "./axiosInstance";

// // Login
// export const login = async (email_id, password) => {
// const res = await axiosInstance.post("/admin/login", { email_id, password });
// return res.data;
// };

// // Register Admin
// export const registerAdmin = async (data) => {
// const res = await axiosInstance.post("/admin/register", data);
// return res.data;
// };

// // Get counts
// export const getCounts = async () => {
// const res = await axiosInstance.get("/admin/counts");
// return res.data;
// };

import axios from "axios";

const axiosInstance = axios.create({
baseURL: "https://document-management-2adw.onrender.com",
headers: { "Content-Type": "application/json" },
});

axiosInstance.interceptors.request.use((config) => {
const token = localStorage.getItem("token");
// if (token) config.headers.Authorization = Bearer ${token};
if (token) config.headers.Authorization = `Bearer ${token}`;

return config;
});

axiosInstance.interceptors.response.use(
(res) => res,
(error) => {
if (error?.response?.status === 401) {
localStorage.removeItem("token");
localStorage.removeItem("user");
localStorage.removeItem("isLoggedIn");
window.location.href = "/login";
}
return Promise.reject(error);
}
);

export default axiosInstance;