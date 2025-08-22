// src/api/file.js
import axiosInstance from "./axiosInstance";

// Upload file (FormData)
export const uploadFile = async (formData) => {
  const res = await axiosInstance.post("/file/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

// Get files in a folder
export const getFilesInFolder = async (folderId) => {
  const res = await axiosInstance.get(`/file/get/${folderId}`);
  return res.data;
};

// Delete file
export const deleteFile = async (fileId) => {
  const res = await axiosInstance.delete(`/file/delete/${fileId}`);
  return res.data;
};

// Update filename
export const updateFileName = async (fileId, data) => {
  const res = await axiosInstance.patch(`/file/update/${fileId}`, data);
  return res.data;
};

// Update alternate name
export const updateAlternateName = async (fileId, data) => {
  const res = await axiosInstance.patch(`/file/update-alternatename/${fileId}`, data);
  return res.data;
};
