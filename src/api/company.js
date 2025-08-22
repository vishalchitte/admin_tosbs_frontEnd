import axiosInstance from "./axiosInstance";

// Create company (adjust if your backend requires groupId in the URL)
export const createCompany = async (data) => {
  const res = await axiosInstance.post("/company/create", data);
  return res.data;
};

// Get companies in a group
export const getCompaniesByGroup = async (groupId) => {
  try {
    const res = await axiosInstance.get(`/company/get/${groupId}`);

    if (Array.isArray(res.data)) {
      return res.data;
    } else if (res.data && Array.isArray(res.data.companies)) {
      return res.data.companies;
    } else if (res.data && Array.isArray(res.data.data)) {
      return res.data.data;
    } else if (res.data && res.data.data) {
      return [res.data.data];
    } else {
      return [];
    }
  } catch (error) {
    console.error("Error fetching companies:", error);
    throw error;
  }
};

// Get a particular company by ID
export const getCompanyById = async (companyId) => {
  try {
    const res = await axiosInstance.get(`/company/get/${companyId}`);
    return res.data;
  } catch (error) {
    console.error("Error fetching company:", error);
    throw error;
  }
};

// Update company (legacy; only if your backend supports /update/:companyId)
export const updateCompany = async (companyId, data) => {
  const res = await axiosInstance.put(`/company/update/${companyId}`, data);
  return res.data;
};

// Update company (recommended; matches route: /company/update/:groupId/:companyId)
export const updateCompanyByGroup = async (groupId, companyId, data) => {
  if (!groupId || !companyId) {
    throw new Error("Missing groupId or companyId");
  }
  const url = `/company/update/${encodeURIComponent(groupId)}/${encodeURIComponent(companyId)}`;
  const res = await axiosInstance.put(url, data);
  return res.data;
};

// Delete company (legacy; only if your backend supports /delete/:companyId)
export const deleteCompany = async (companyId) => {
  const res = await axiosInstance.delete(`/company/delete/${companyId}`);
  return res.data;
};

// Delete company (recommended; matches route: /company/delete/:groupId/:companyId)
export const deleteCompanyByGroup = async (groupId, companyId) => {
  if (!groupId || !companyId) {
    throw new Error("Missing groupId or companyId");
  }
  const url = `/company/delete/${encodeURIComponent(groupId)}/${encodeURIComponent(companyId)}`;
  const res = await axiosInstance.delete(url);
  return res.data;
};
