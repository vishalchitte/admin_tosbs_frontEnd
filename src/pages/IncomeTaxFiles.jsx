import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { FiFolder, FiPlus, FiEdit2, FiEye, FiTrash2, FiImage } from "react-icons/fi";
import api from "../api/axiosInstance";

const brandColor = "rgb(21, 87, 82)";
const CATEGORY = "Income Tax";

function formatDate(value) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return (
    d.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" }) +
    " " +
    d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
  );
}

export default function IncomeTaxFiles() {
  const { groupId, companyId } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();

  const [groupName, setGroupName] = useState(state?.groupName || "");
  const [companyName, setCompanyName] = useState(state?.companyName || "");

  // Upload form state
  const [fileBlob, setFileBlob] = useState(null);
  const [docName, setDocName] = useState("");
  const [docType, setDocType] = useState("");
  const [docCategory, setDocCategory] = useState("");
  const [period, setPeriod] = useState("FY"); // FY or MONTH
  const [year, setYear] = useState("");
  const [remark, setRemark] = useState("");

  // Files list
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch names if missing
  useEffect(() => {
    let ignore = false;
    const fetchNames = async () => {
      try {
        if (!groupName) {
          const g = await api.get(`/group/get/${groupId}`);
          if (!ignore) setGroupName(g?.data?.data?.group_name || "Group");
        }
        if (!companyName) {
          const c = await api.get(`/company/get/${companyId}`);
          if (!ignore) setCompanyName(c?.data?.data?.company_name || "Company");
        }
      } catch {
        if (!ignore) {
          if (!groupName) setGroupName("Group");
          if (!companyName) setCompanyName("Company");
        }
      }
    };
    if (!groupName || !companyName) fetchNames();
    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groupId, companyId]);

  // Load files for Income Tax
  const loadFiles = async () => {
    setLoading(true);
    try {
      // TODO: replace with your backend endpoint
      // Example: GET /files?groupId=&companyId=&category=Income%20Tax
      const res = await api.get("/files", {
        params: { groupId, companyId, category: CATEGORY },
      });
      setFiles(res?.data?.data || []);
    } catch {
      setFiles([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFiles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groupId, companyId]);

  const onUpload = async () => {
    if (!fileBlob) return;
    try {
      const form = new FormData();
      form.append("file", fileBlob);
      form.append("groupId", groupId);
      form.append("companyId", companyId);
      form.append("category", CATEGORY);
      form.append("documentName", docName);
      form.append("documentType", docType);
      form.append("documentCategory", docCategory);
      form.append("period", period); // FY or MONTH
      form.append("year", year);
      form.append("remark", remark);

      // TODO: replace with your upload endpoint
      await api.post("/files/upload", form);

      // Refresh list and reset minimal fields
      await loadFiles();
      setDocName("");
      setDocType("");
      setDocCategory("");
      setYear("");
      setRemark("");
      setFileBlob(null);
    } catch (e) {
      console.error("Upload failed:", e);
    }
  };

  const onEdit = (f) => {
    // TODO: open edit modal if required
    console.log("edit", f);
  };

  const onView = (f) => {
    window.open(f?.url || "#", "_blank", "noopener,noreferrer");
  };

  const onDelete = async (f) => {
    if (!window.confirm(`Delete "${f?.name}"?`)) return;
    try {
      // TODO: replace with your delete endpoint
      await api.delete(`/files/${f.id}`);
      setFiles((prev) => prev.filter((x) => x.id !== f.id));
    } catch (e) {
      console.error("Delete failed:", e);
    }
  };

  return (
    <div className="w-full p-4 md:p-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <FiFolder className="text-2xl" style={{ color: brandColor }} />
        <h1 className="text-2xl font-bold" style={{ color: brandColor }}>
          Income Tax
        </h1>
      </div>

      {/* Breadcrumb: Group > Company > Income Tax */}
      <div className="mb-6 text-sm flex items-center gap-2">
        <span
          className="text-orange-500 hover:underline cursor-pointer"
          onClick={() => navigate("/groups")}
        >
          {groupName || "Group"}
        </span>
        <span className="text-orange-500">{">"}</span>
        <span
          className="text-orange-500 hover:underline cursor-pointer"
          onClick={() =>
            navigate(`/groups/${groupId}/entities/${companyId}/folders`, {
              state: { groupName, companyName },
            })
          }
        >
          {companyName || "Company"}
        </span>
        <span className="text-orange-500">{">"}</span>
        <span className="text-orange-500">Income Tax</span>
      </div>

      {/* Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Form */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <label className="block text-sm font-medium text-gray-700 mb-2">Upload file</label>

          <div className="flex items-center justify-between border rounded-lg px-3 py-2 mb-4">
            <span className="text-gray-600">
              {files.length} / 1
            </span>
            <label className="cursor-pointer">
              <input
                type="file"
                className="hidden"
                onChange={(e) => setFileBlob(e.target.files?.[0] || null)}
              />
              <FiPlus className="text-xl" style={{ color: brandColor }} />
            </label>
          </div>

          <div className="space-y-4">
            <Input
              label="Document Name"
              placeholder="Enter Document Name"
              value={docName}
              onChange={setDocName}
            />
            <Input
              label="Document Type"
              placeholder="Enter Document Type"
              value={docType}
              onChange={setDocType}
            />
            <SelectLike
              label="Document Category"
              placeholder="Select Document Category"
              value={docCategory}
              onChange={setDocCategory}
            />
            {/* Period */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Period</label>
              <div className="flex items-center gap-8">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="period"
                    value="FY"
                    checked={period === "FY"}
                    onChange={() => setPeriod("FY")}
                  />
                  <span>Financial Year</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="period"
                    value="MONTH"
                    checked={period === "MONTH"}
                    onChange={() => setPeriod("MONTH")}
                  />
                  <span>Month</span>
                </label>
              </div>
            </div>

            <Input
              label="Select Year"
              placeholder="Select Year"
              value={year}
              onChange={setYear}
            />

            <Input
              label="Remark"
              placeholder="Enter Remark"
              value={remark}
              onChange={setRemark}
            />

            <button
              type="button"
              onClick={onUpload}
              className="w-full h-12 rounded-md text-white font-medium"
              style={{ background: brandColor }}
              disabled={!fileBlob}
            >
              Upload
            </button>
          </div>
        </div>

        {/* Right: List */}
        <div className="bg-white rounded-xl p-4 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "rgba(21, 87, 82, 0.08)" }}>
                <Th>No.</Th>
                <Th>File Details</Th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={2} className="py-6 text-center text-gray-500">
                    Loading...
                  </td>
                </tr>
              ) : files.length === 0 ? (
                <tr>
                  <td colSpan={2} className="py-6 text-center text-gray-500">
                    No data uploaded
                  </td>
                </tr>
              ) : (
                files.map((f, idx) => (
                  <tr key={f.id || idx} className="border-b">
                    <td className="py-4 px-4 align-top">{idx + 1}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-start gap-4">
                        <div
                          className="w-10 h-10 rounded-md flex items-center justify-center"
                          style={{ background: "rgba(21, 87, 82, 0.12)", color: brandColor }}
                        >
                          <FiImage className="text-xl" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-gray-800">{f.name || "File"}</p>
                            <div className="flex items-center gap-4" style={{ color: brandColor }}>
                              <button
                                type="button"
                                title="Edit"
                                onClick={() => onEdit(f)}
                                className="hover:opacity-80"
                              >
                                <FiEdit2 />
                              </button>
                              <button
                                type="button"
                                title="View"
                                onClick={() => onView(f)}
                                className="hover:opacity-80"
                              >
                                <FiEye />
                              </button>
                              <button
                                type="button"
                                title="Delete"
                                onClick={() => onDelete(f)}
                                className="hover:opacity-80 text-red-600"
                              >
                                <FiTrash2 />
                              </button>
                            </div>
                          </div>
                          <div className="text-xs text-gray-600 mt-1">
                            <div>
                              <span className="font-medium">Category:- </span>
                              {f.category || CATEGORY}
                            </div>
                            <div className="mt-1">{formatDate(f.createdAt || f.created_at || Date.now())}</div>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          <div className="px-4 py-3 text-xs text-gray-500">
            {files.length === 0 ? "—" : `1–${files.length} of ${files.length}`}
          </div>
        </div>
      </div>
    </div>
  );
}

function Th({ children, center }) {
  return (
    <th
      className={`py-3 px-4 ${center ? "text-center" : "text-left"}`}
      style={{ color: brandColor, fontWeight: 700 }}
    >
      {children}
    </th>
  );
}

function Input({ label, placeholder, value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-200"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function SelectLike({ label, placeholder, value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <div className="w-full border rounded-lg px-3 py-2 text-gray-500 flex items-center justify-between">
        <input
          className="outline-none flex-1"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <span className="ml-2">▾</span>
      </div>
    </div>
  );
}
