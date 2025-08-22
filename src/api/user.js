// src/api/user.js
import axiosInstance from "./axiosInstance";

/**
 * Send OTP to a user
 * @param {Object} data - { mobile: string } or other backend-required fields
 */
export const sendOtp = async (data) => {
  const res = await axiosInstance.post("/user/send-otp", data);
  return res.data;
};

/**
 * Verify OTP for a user
 * @param {Object} data - { mobile: string, otp: string }
 */
export const verifyOtp = async (data) => {
  const res = await axiosInstance.post("/user/verify-otp", data);
  return res.data;
};

/**
 * Get logged-in user access rights
 */
export const getUserAccess = async () => {
  const res = await axiosInstance.get("/user/access");
  return res.data;
};

/**
 * Search files
 * @param {string} searchKeyword
 * @param {string|number} year
 */
export const searchFiles = async (searchKeyword, year) => {
  const res = await axiosInstance.post(
    `/user/search?searchKeyword=${encodeURIComponent(searchKeyword)}&year=${encodeURIComponent(year)}`
  );
  return res.data;
};

/**
 * Search groups
 * @param {string} searchKeyword
 */
export const searchGroups = async (searchKeyword) => {
  const res = await axiosInstance.post(
    `/user/search-group?searchKeyword=${encodeURIComponent(searchKeyword)}`
  );
  return res.data;
};

/**
 * Search companies inside a group
 * @param {string} searchKeyword
 * @param {string} groupId
 */
export const searchCompanies = async (searchKeyword, groupId) => {
  const res = await axiosInstance.post(
    `/user/search-company?searchKeyword=${encodeURIComponent(searchKeyword)}&groupId=${groupId}`
  );
  return res.data;
};

/**
 * Search folders inside a company
 * @param {string} searchKeyword
 * @param {string} groupId
 * @param {string} companyId
 */
export const searchFolders = async (searchKeyword, groupId, companyId) => {
  const res = await axiosInstance.post(
    `/user/search-folder?searchKeyword=${encodeURIComponent(searchKeyword)}&groupId=${groupId}&companyId=${companyId}`
  );
  return res.data;
};

/**
 * Get total file count
 */
export const getFileCount = async () => {
  const res = await axiosInstance.get("/user/file-count");
  return res.data;
};
