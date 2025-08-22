
import axiosInstance from "./axiosInstance";

export const login = async (email_id, password, googleAuth = null) => {
  let payload = { email_id, password };
  
  // If Google authentication is provided, include it in the payload
  if (googleAuth) {
    payload = {
      email_id,
      password,
      googleToken: googleAuth.googleToken,
      googleUser: googleAuth.googleUser,
      isGoogleAuth: true
    };
  }
  
  const res = await axiosInstance.post("/admin/login", payload);
  return res.data;
};

export const registerAdmin = async (data) => {
const res = await axiosInstance.post("/admin/register", data);
return res.data;
};

export const getCounts = async () => {
const res = await axiosInstance.get("/admin/counts");
return res.data;
};

// export const getAllProfiles = async () => {
// const res = await axiosInstance.get("/admin/all-profile");
// return res.data;
// };
// in ../api/admin.js
export const getAllProfiles = async (params = {}) => {
  const res = await axiosInstance.get("/admin/all-profile", { params });
  // Normalize to array here if you know the exact response shape
  return Array.isArray(res.data) ? res.data
       : Array.isArray(res.data?.data) ? res.data.data
       : Array.isArray(res.data?.profiles) ? res.data.profiles
       : [];
};