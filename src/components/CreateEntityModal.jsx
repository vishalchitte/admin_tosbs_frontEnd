import React, { useState, useEffect } from "react";
import api from "../api/axiosInstance";
import { getGroups } from "../api/group";
import { createCompany, updateCompany } from "../api/company";

export default function CreateEntityModal({ groupId, entity, isEdit = false, onClose, onCreated }) {
  const brandColor = "#155752";
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    company_name: "",
    group: "",
    constitution: "",
    panNumber: "",
    gstNumber: "",
    address_line1: "",
    address_line2: "",
    natureOfBusiness: "",
    businessHrsFrom: "09:00",
    businessHrsTo: "18:00",
    businessPeriodFrom: "AM",
    businessPeriodTo: "PM",
    promoters: [
      {
        promoter_name: "",
        promoter_dob: "",
        promoter_email: "",
        promoter_mobile: "",
        promoter_address: ""
      }
    ],
    finance: [
      {
        financeHeadName: "",
        financeHeadMobile: ""
      }
    ]
  });

  const [errors, setErrors] = useState({});

  // Initialize form data for edit mode
  useEffect(() => {
    if (isEdit && entity) {
      // Parse business hours
      const fromTime = entity.businessHrsFrom || "09:00";
      const toTime = entity.businessHrsTo || "18:00";
      const fromPeriod = fromTime.includes("PM") ? "PM" : "AM";
      const toPeriod = toTime.includes("PM") ? "PM" : "AM";
      
      // Parse address
      const addressParts = (entity.address || "").split(", ");
      const addressLine1 = addressParts[0] || "";
      const addressLine2 = addressParts.slice(1).join(", ") || "";

      setFormData({
        company_name: entity.company_name || "",
        group: entity.groupId || "",
        constitution: entity.constitution || "",
        panNumber: entity.panNumber || "",
        gstNumber: entity.gstNumber || "",
        address_line1: addressLine1,
        address_line2: addressLine2,
        natureOfBusiness: entity.natureOfBusiness || "",
        businessHrsFrom: fromTime.replace(" AM", "").replace(" PM", ""),
        businessHrsTo: toTime.replace(" AM", "").replace(" PM", ""),
        businessPeriodFrom: fromPeriod,
        businessPeriodTo: toPeriod,
        promoters: entity.promoters && entity.promoters.length > 0 ? entity.promoters : [
          {
            promoter_name: "",
            promoter_dob: "",
            promoter_email: "",
            promoter_mobile: "",
            promoter_address: ""
          }
        ],
        finance: entity.finance && entity.finance.length > 0 ? entity.finance : [
          {
            financeHeadName: "",
            financeHeadMobile: ""
          }
        ]
      });
    }
  }, [isEdit, entity]);

  // Fetch groups on component mount
  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const groupsData = await getGroups();
        setGroups(groupsData);
      } catch (error) {
        console.error("Error fetching groups:", error);
        setErrorMessage("Failed to load groups. Please try again.");
      }
    };
    fetchGroups();
  }, []);

  // Validation functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateMobile = (mobile) => {
    const mobileRegex = /^[6-9]\d{9}$/;
    return mobileRegex.test(mobile);
  };

  const validatePAN = (pan) => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return panRegex.test(pan);
  };

  const validateGST = (gst) => {
    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    return gstRegex.test(gst);
  };

  const validate = () => {
    const newErrors = {};
    
    // Company details validation
    if (!formData.company_name.trim()) newErrors.company_name = "Company name is required";
    if (!formData.group) newErrors.group = "Group is required";
    if (!formData.constitution.trim()) newErrors.constitution = "Constitution is required";
    
    // PAN and GST validation
    if (!formData.panNumber.trim()) {
      newErrors.panNumber = "PAN number is required";
    } else if (!validatePAN(formData.panNumber.trim())) {
      newErrors.panNumber = "Invalid PAN format (e.g., ABCDE1234F)";
    }
    
    if (!formData.gstNumber.trim()) {
      newErrors.gstNumber = "GST number is required";
    } else if (!validateGST(formData.gstNumber.trim())) {
      newErrors.gstNumber = "Invalid GST format";
    }
    
    // Address validation
    if (!formData.address_line1.trim()) newErrors.address_line1 = "Address line 1 is required";
    if (!formData.natureOfBusiness.trim()) newErrors.natureOfBusiness = "Nature of business is required";
    
    // Business hours validation
    if (!formData.businessHrsFrom) newErrors.businessHrsFrom = "Business hours from is required";
    if (!formData.businessHrsTo) newErrors.businessHrsTo = "Business hours to is required";
    
    // Validate promoters
    formData.promoters.forEach((promoter, index) => {
      if (!promoter.promoter_name.trim()) {
        newErrors[`promoter_name_${index}`] = "Promoter name is required";
      }
      if (!promoter.promoter_email.trim()) {
        newErrors[`promoter_email_${index}`] = "Promoter email is required";
      } else if (!validateEmail(promoter.promoter_email.trim())) {
        newErrors[`promoter_email_${index}`] = "Invalid email format";
      }
      if (!promoter.promoter_mobile.trim()) {
        newErrors[`promoter_mobile_${index}`] = "Promoter mobile is required";
      } else if (!validateMobile(promoter.promoter_mobile.trim())) {
        newErrors[`promoter_mobile_${index}`] = "Invalid mobile number (10 digits starting with 6-9)";
      }
      if (!promoter.promoter_dob) {
        newErrors[`promoter_dob_${index}`] = "Promoter DOB is required";
      }
      if (!promoter.promoter_address.trim()) {
        newErrors[`promoter_address_${index}`] = "Promoter address is required";
      }
    });

    // Validate finance heads
    formData.finance.forEach((finance, index) => {
      if (!finance.financeHeadName.trim()) {
        newErrors[`finance_name_${index}`] = "Finance head name is required";
      }
      if (!finance.financeHeadMobile.trim()) {
        newErrors[`finance_mobile_${index}`] = "Finance head mobile is required";
      } else if (!validateMobile(finance.financeHeadMobile.trim())) {
        newErrors[`finance_mobile_${index}`] = "Invalid mobile number (10 digits starting with 6-9)";
      }
    });

    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleArrayChange = (type, index, field, value) => {
    const updated = [...formData[type]];
    updated[index][field] = value;
    setFormData({ ...formData, [type]: updated });
    
    // Clear error when user starts typing
    const errorKey = `${field}_${index}`;
    if (errors[errorKey]) {
      setErrors({ ...errors, [errorKey]: "" });
    }
  };

  const addPromoter = () => {
    setFormData({
      ...formData,
      promoters: [
        ...formData.promoters,
        {
          promoter_name: "",
          promoter_dob: "",
          promoter_email: "",
          promoter_mobile: "",
          promoter_address: ""
        }
      ]
    });
  };

  const removePromoter = (index) => {
    if (formData.promoters.length > 1) {
      const updated = [...formData.promoters];
      updated.splice(index, 1);
      setFormData({ ...formData, promoters: updated });
    }
  };

  const addFinanceHead = () => {
    setFormData({
      ...formData,
      finance: [
        ...formData.finance,
        {
          financeHeadName: "",
          financeHeadMobile: ""
        }
      ]
    });
  };

  const removeFinanceHead = (index) => {
    if (formData.finance.length > 1) {
      const updated = [...formData.finance];
      updated.splice(index, 1);
      setFormData({ ...formData, finance: updated });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      const payload = {
        groupId: formData.group || groupId,
        company_name: formData.company_name,
        constitution: formData.constitution,
        panNumber: formData.panNumber,
        gstNumber: formData.gstNumber,
        address: `${formData.address_line1}${formData.address_line2 ? ', ' + formData.address_line2 : ''}`,
        natureOfBusiness: formData.natureOfBusiness,
        businessHrsFrom: `${formData.businessHrsFrom} ${formData.businessPeriodFrom}`,
        businessHrsTo: `${formData.businessHrsTo} ${formData.businessPeriodTo}`,
        promoters: formData.promoters.map(promoter => ({
          promoter_name: promoter.promoter_name,
          promoter_mobile: promoter.promoter_mobile,
          promoter_email: promoter.promoter_email,
          promoter_dob: promoter.promoter_dob,
          promoter_address: promoter.promoter_address
        })),
        finance: formData.finance.map(finance => ({
          financeHeadName: finance.financeHeadName,
          financeHeadMobile: finance.financeHeadMobile
        }))
      };
      
      if (isEdit && entity) {
        await updateCompany(entity._id, payload);
      } else {
        await createCompany(payload);
      }
      
      onCreated();
      onClose();
    } catch (err) {
      console.error(isEdit ? "Update entity error:" : "Create entity error:", err);
      setErrorMessage(
        err?.response?.data?.message ||
        err?.message ||
        `Failed to ${isEdit ? 'update' : 'create'} entity. Please try again.`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">{isEdit ? 'Edit Entity' : 'Create Entity'}</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {errorMessage && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
              {errorMessage}
            </div>
          )}

          {/* Company Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Company Name</label>
            <input
              type="text"
              name="company_name"
              placeholder="Enter here"
              value={formData.company_name}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
            />
            {errors.company_name && <p className="text-red-500 text-sm mt-1">{errors.company_name}</p>}
          </div>

          {/* Group and Constitution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Group</label>
              <select
                name="group"
                value={formData.group}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              >
                <option value="">Select</option>
                {groups.map((group) => (
                  <option key={group._id} value={group._id}>
                    {group.group_name}
                  </option>
                ))}
              </select>
              {errors.group && <p className="text-red-500 text-sm mt-1">{errors.group}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Constitution</label>
              <input
                type="text"
                name="constitution"
                placeholder="Enter constitution type"
                value={formData.constitution}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              />
              {errors.constitution && <p className="text-red-500 text-sm mt-1">{errors.constitution}</p>}
            </div>
          </div>

          {/* PAN and GSTIN */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">PAN</label>
              <input
                type="text"
                name="panNumber"
                placeholder="Enter here"
                value={formData.panNumber}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              />
              {errors.panNumber && <p className="text-red-500 text-sm mt-1">{errors.panNumber}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">GSTIN</label>
              <input
                type="text"
                name="gstNumber"
                placeholder="Enter here"
                value={formData.gstNumber}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              />
              {errors.gstNumber && <p className="text-red-500 text-sm mt-1">{errors.gstNumber}</p>}
            </div>
          </div>

          {/* Residential Address */}
          <div>
            <label className="block text-sm font-medium mb-1">Residential Address</label>
            <div className="space-y-3">
              <input
                type="text"
                name="address_line1"
                placeholder="Address line 1"
                value={formData.address_line1}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              />
              <input
                type="text"
                name="address_line2"
                placeholder="Address line 2/Landmark"
                value={formData.address_line2}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>
            {errors.address_line1 && <p className="text-red-500 text-sm mt-1">{errors.address_line1}</p>}
          </div>

          {/* Brief Nature Of Business */}
          <div>
            <label className="block text-sm font-medium mb-1">Brief Nature Of Business</label>
            <textarea
              name="natureOfBusiness"
              placeholder="Enter here"
              value={formData.natureOfBusiness}
              onChange={handleChange}
              rows={3}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 resize-none"
            />
            {errors.natureOfBusiness && <p className="text-red-500 text-sm mt-1">{errors.natureOfBusiness}</p>}
          </div>

          {/* Business Hours */}
          <div>
            <label className="block text-sm font-medium mb-1">Business Hours</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-600 mb-1">From</label>
                <div className="flex gap-2">
                  <input
                    type="time"
                    name="businessHrsFrom"
                    value={formData.businessHrsFrom}
                    onChange={handleChange}
                    className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                  />
                  <div className="flex">
                    <button
                      type="button"
                      onClick={() => setFormData({...formData, businessPeriodFrom: "AM"})}
                      className={`px-4 py-2 border border-gray-300 rounded-l-lg text-sm font-medium transition-colors ${
                        formData.businessPeriodFrom === "AM" 
                          ? "text-white border-green-600" 
                          : "bg-white text-gray-700 hover:bg-gray-50"
                      }`}
                      style={{ background: formData.businessPeriodFrom === "AM" ? brandColor : "white" }}
                    >
                      AM
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({...formData, businessPeriodFrom: "PM"})}
                      className={`px-4 py-2 border border-gray-300 rounded-r-lg text-sm font-medium transition-colors ${
                        formData.businessPeriodFrom === "PM" 
                          ? "text-white border-green-600" 
                          : "bg-white text-gray-700 hover:bg-gray-50"
                      }`}
                      style={{ background: formData.businessPeriodFrom === "PM" ? brandColor : "white" }}
                    >
                      PM
                    </button>
                  </div>
                </div>
                {errors.businessHrsFrom && <p className="text-red-500 text-sm mt-1">{errors.businessHrsFrom}</p>}
              </div>

              <div>
                <label className="block text-xs text-gray-600 mb-1">To</label>
                <div className="flex gap-2">
                  <input
                    type="time"
                    name="businessHrsTo"
                    value={formData.businessHrsTo}
                    onChange={handleChange}
                    className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                  />
                  <div className="flex">
                    <button
                      type="button"
                      onClick={() => setFormData({...formData, businessPeriodTo: "AM"})}
                      className={`px-4 py-2 border border-gray-300 rounded-l-lg text-sm font-medium transition-colors ${
                        formData.businessPeriodTo === "AM" 
                          ? "text-white border-green-600" 
                          : "bg-white text-gray-700 hover:bg-gray-50"
                      }`}
                      style={{ background: formData.businessPeriodTo === "AM" ? brandColor : "white" }}
                    >
                      AM
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({...formData, businessPeriodTo: "PM"})}
                      className={`px-4 py-2 border border-gray-300 rounded-r-lg text-sm font-medium transition-colors ${
                        formData.businessPeriodTo === "PM" 
                          ? "text-white border-green-600" 
                          : "bg-white text-gray-700 hover:bg-gray-50"
                      }`}
                      style={{ background: formData.businessPeriodTo === "PM" ? brandColor : "white" }}
                    >
                      PM
                    </button>
                  </div>
                </div>
                {errors.businessHrsTo && <p className="text-red-500 text-sm mt-1">{errors.businessHrsTo}</p>}
              </div>
            </div>
          </div>

          {/* Promoters Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">Name Of Promoter</h3>

            {formData.promoters.map((promoter, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-medium text-gray-700">Promoter {index + 1}</span>
                  {formData.promoters.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removePromoter(index)}
                      className="text-red-500 hover:text-red-700 text-sm"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Name Of Promoter</label>
                    <input
                      type="text"
                      placeholder="Enter here"
                      value={promoter.promoter_name}
                      onChange={(e) => handleArrayChange("promoters", index, "promoter_name", e.target.value)}
                      className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                    />
                    {errors[`promoter_name_${index}`] && (
                      <p className="text-red-500 text-sm mt-1">{errors[`promoter_name_${index}`]}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Date of Birth of Promoter</label>
                    <input
                      type="date"
                      value={promoter.promoter_dob}
                      onChange={(e) => handleArrayChange("promoters", index, "promoter_dob", e.target.value)}
                      className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                    />
                    {errors[`promoter_dob_${index}`] && (
                      <p className="text-red-500 text-sm mt-1">{errors[`promoter_dob_${index}`]}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Email Id</label>
                    <input
                      type="email"
                      placeholder="Enter here"
                      value={promoter.promoter_email}
                      onChange={(e) => handleArrayChange("promoters", index, "promoter_email", e.target.value)}
                      className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                    />
                    {errors[`promoter_email_${index}`] && (
                      <p className="text-red-500 text-sm mt-1">{errors[`promoter_email_${index}`]}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Contact No</label>
                    <input
                      type="tel"
                      placeholder="9876543210"
                      value={promoter.promoter_mobile}
                      onChange={(e) => handleArrayChange("promoters", index, "promoter_mobile", e.target.value)}
                      className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                    />
                    {errors[`promoter_mobile_${index}`] && (
                      <p className="text-red-500 text-sm mt-1">{errors[`promoter_mobile_${index}`]}</p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-1">Address</label>
                    <textarea
                      placeholder="Enter promoter address"
                      value={promoter.promoter_address}
                      onChange={(e) => handleArrayChange("promoters", index, "promoter_address", e.target.value)}
                      rows={2}
                      className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 resize-none"
                    />
                    {errors[`promoter_address_${index}`] && (
                      <p className="text-red-500 text-sm mt-1">{errors[`promoter_address_${index}`]}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addPromoter}
              className="w-full py-2 px-4 rounded-lg font-medium transition-colors text-white"
              style={{ background: brandColor }}
            >
              + Add More Promoter
            </button>
          </div>

          {/* Finance Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">Name Of Accountant/Finance Head</h3>

            {formData.finance.map((finance, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-medium text-gray-700">Finance Head {index + 1}</span>
                  {formData.finance.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeFinanceHead(index)}
                      className="text-red-500 hover:text-red-700 text-sm"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Name Of Accountant/Finance Head</label>
                    <input
                      type="text"
                      placeholder="Enter here"
                      value={finance.financeHeadName}
                      onChange={(e) => handleArrayChange("finance", index, "financeHeadName", e.target.value)}
                      className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                    />
                    {errors[`finance_name_${index}`] && (
                      <p className="text-red-500 text-sm mt-1">{errors[`finance_name_${index}`]}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Contact No</label>
                    <input
                      type="tel"
                      placeholder="9876543210"
                      value={finance.financeHeadMobile}
                      onChange={(e) => handleArrayChange("finance", index, "financeHeadMobile", e.target.value)}
                      className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                    />
                    {errors[`finance_mobile_${index}`] && (
                      <p className="text-red-500 text-sm mt-1">{errors[`finance_mobile_${index}`]}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addFinanceHead}
              className="w-full py-2 px-4 rounded-lg font-medium transition-colors text-white"
              style={{ background: brandColor }}
            >
              + Add More Finance Head
            </button>
          </div>

          {/* Submit Button */}
          <div className="pt-6 border-t border-gray-200">
            <button
              type="submit"
              disabled={loading}
              className={`w-full text-white py-3 rounded-lg font-medium transition-colors ${
                loading ? "opacity-50 cursor-not-allowed" : "hover:opacity-90"
              }`}
              style={{ background: brandColor }}
            >
              {loading ? (isEdit ? "Updating..." : "Creating...") : (isEdit ? "Update" : "Create")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
