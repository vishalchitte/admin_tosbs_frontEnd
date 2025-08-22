// src/api/updates.js
import axiosInstance from "./axiosInstance";

// Admin adds update
export const addAdminUpdate = async (formData) => {
  const res = await axiosInstance.post("/updates/admin/add", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

// Get admin updates
export const getAdminUpdates = async () => {
  const res = await axiosInstance.get("/updates/admin/get");
  return res.data;
};

// Change update status
export const updateAdminStatus = async (data) => {
  const res = await axiosInstance.patch("/updates/admin/status", data);
  return res.data;
};

// User adds update
export const addUserUpdate = async (data) => {
  const res = await axiosInstance.post("/updates/user/add", data);
  return res.data;
};

// Get user updates
export const getUserUpdates = async () => {
  const res = await axiosInstance.get("/updates/user/get");
  return res.data;
};
