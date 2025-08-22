
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { FiFolder, FiEdit2, FiEye, FiTrash2 } from "react-icons/fi";
import api from "../api/axiosInstance";

const brandColor = "rgb(21, 87, 82)";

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
function Input({ label, placeholder, value, onChange, type = "text" }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-200"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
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

export default function LoginCreds() {
  const { groupId, companyId } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();

  const [groupName, setGroupName] = useState(state?.groupName || "");
  const [companyName, setCompanyName] = useState(state?.companyName || "");

  const [portalName, setPortalName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remark, setRemark] = useState("");

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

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
    return () => { ignore = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groupId, companyId]);

  const loadCreds = async () => {
    setLoading(true);
    try {
      const res = await api.get("/creds", { params: { groupId, companyId } });
      setItems(res?.data?.data || []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCreds();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groupId, companyId]);

  const onSave = async () => {
    if (!portalName || !username || !password) return;
    try {
      const payload = {
        groupId,
        companyId,
        portalName,
        username,
        password,
        remark,
        category: "Login Creds",
      };
      await api.post("/creds", payload);
      await loadCreds();
      setPortalName(""); setUsername(""); setPassword(""); setRemark("");
    } catch (e) { console.error("Save failed:", e); }
  };

  const onEdit = (it) => {
    setPortalName(it.portalName || "");
    setUsername(it.username || "");
    setPassword(it.password || "");
    setRemark(it.remark || "");
  };
  const onView = (it) => {
    alert(
      `Portal: ${it.portalName}\nUsername: ${it.username}\nPassword: ${it.password}\nRemark: ${it.remark || "NA"}`
    );
  };
  const onDelete = async (it) => {
    if (!window.confirm(`Delete credentials for "${it.portalName}"?`)) return;
    try {
      await api.delete(`/creds/${it.id}`);
      setItems((prev) => prev.filter((x) => x.id !== it.id));
    } catch (e) { console.error("Delete failed:", e); }
  };

  return (
    <div className="w-full p-4 md:p-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <FiFolder className="text-2xl" style={{ color: brandColor }} />
        <h1 className="text-2xl font-bold" style={{ color: brandColor }}>
          Login Creds
        </h1>
      </div>

      {/* Breadcrumb */}
      <div className="mb-6 text-sm flex items-center gap-2">
        <span className="text-orange-500 hover:underline cursor-pointer" onClick={() => navigate("/groups")}>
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
        <span className="text-orange-500">Login Creds</span>
      </div>

      {/* Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left form */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <Input label="Portal Name" placeholder="Enter Portal Name" value={portalName} onChange={setPortalName} />
          <div className="mt-4" />
          <Input label="Username" placeholder="Enter username" value={username} onChange={setUsername} />
          <div className="mt-4" />
          <Input label="Password" type="password" placeholder="Enter Password" value={password} onChange={setPassword} />
          <div className="mt-4" />
          <Input label="Remark" placeholder="Enter Remark" value={remark} onChange={setRemark} />
          <div className="mt-6" />
          <button
            type="button"
            onClick={onSave}
            className="w-full h-12 rounded-md text-white font-medium"
            style={{ background: brandColor }}
            disabled={!portalName || !username || !password}
          >
            Save
          </button>
        </div>

        {/* Right list */}
        <div className="bg-white rounded-xl p-0 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "rgba(21, 87, 82, 0.08)" }}>
                <Th>No.</Th>
                <Th>File Details</Th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={2} className="py-6 text-center text-gray-500">Loading...</td></tr>
              ) : items.length === 0 ? (
                <tr><td colSpan={2} className="py-6 text-center text-gray-500">No data uploaded</td></tr>
              ) : (
                items.map((it, idx) => (
                  <tr key={it.id || idx} className={idx % 2 === 1 ? "bg-gray-50" : ""}>
                    <td className="py-5 px-4 align-top">{idx + 1}</td>
                    <td className="py-5 px-4">
                      <div className="flex items-start gap-4">
                        {/* Small lock-like tile */}
                        <div className="w-10 h-12 rounded-md border flex items-center justify-center" style={{ borderColor: "#e5e7eb", background: "#ffe8db" }}>
                          <div style={{ width: 16, height: 20, background: "#ff6a3d", borderRadius: 3 }} />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-800">{it.portalName || "Portal"}</p>
                          <div className="text-xs text-gray-600 mt-1 space-y-1">
                            <div><span className="font-medium">Username:- </span>{it.username || "NA"}</div>
                            <div><span className="font-medium">Password:- </span>{it.password || "NA"}</div>
                            <div className="mt-1">{formatDate(it.createdAt || it.created_at || Date.now())}</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-4" style={{ color: brandColor }}>
                          <button title="Edit" onClick={() => onEdit(it)} className="hover:opacity-80"><FiEdit2 /></button>
                          <button title="View" onClick={() => onView(it)} className="hover:opacity-80"><FiEye /></button>
                          <button title="Delete" onClick={() => onDelete(it)} className="hover:opacity-80 text-red-600"><FiTrash2 /></button>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          <div className="px-4 py-3 text-xs text-gray-500">
            {items.length === 0 ? "—" : `1–${items.length} of ${items.length}`}
          </div>
        </div>
      </div>
    </div>
  );
}
