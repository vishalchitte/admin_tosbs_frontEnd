import axios from "axios";

const axiosInstance = axios.create({
baseURL: "https://document-management-2adw.onrender.com",
headers: { "Content-Type": "application/json" },
});

// Attach Authorization token from localStorage on every request
axiosInstance.interceptors.request.use((config) => {
const token = localStorage.getItem("token"); // must match your storage key
if (token) {
config.headers.Authorization =  `Bearer ${token}`;

}
return config;
});

// Optional: handle expired/invalid token globally
axiosInstance.interceptors.response.use(
(response) => response,
(error) => {
if (error?.response?.status === 401) {
// Token invalid/expired: clear and redirect to login
localStorage.removeItem("token");
localStorage.removeItem("user");
localStorage.removeItem("isLoggedIn");
// Force navigation so ProtectedRoute/guards take effect
window.location.href = "/login";
}
return Promise.reject(error);
}
);

export default axiosInstance;