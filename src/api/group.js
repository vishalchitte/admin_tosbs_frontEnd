// src/api/group.js
import axiosInstance from "./axiosInstance";



// Create group
// after mutation, invalidate cache
export const createGroup = async (payload) => {
  const res = await axiosInstance.post("/group/create", payload);
  return res.data;
};
// export const createGroup = async (payload) => {
//   const res = await axiosInstance.post("/group/create", payload);
//   return res.data; // returns { success, message, data }
// };

// // Get all groups
// export const getGroups = async () => {
//   const res = await axiosInstance.get("/group/get");
//   return res.data.data || []; // ✅ return only the groups array
// };
export const getGroups = async () => {
  const res = await axiosInstance.get("/group/get");
  return res.data.data || [];
};

// Get particular group
export const getGroupById = async (id) => {
  const res = await axiosInstance.get(`/group/get/${id}`);
  return res.data.data;
};

// Update group
export const updateGroup = async (groupId, companyId, payload) => {
  const res = await axiosInstance.patch(`/group/update/${groupId}/${companyId}`, payload);
  return res.data;
};

// Delete group
export const deleteGroup = async (groupId, companyId) => {
  const res = await axiosInstance.delete(`/group/delete/${groupId}/${companyId}`);
  return res.data;
};
