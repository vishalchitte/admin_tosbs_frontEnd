
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FiEye, FiEdit2, FiTrash2, FiFolder, FiArrowRight } from "react-icons/fi";
import api from "../api/axiosInstance";
import { getCompaniesByGroup, deleteCompanyByGroup } from "../api/company";
import CreateEntityModal from "../components/CreateEntityModal";

export default function Entity() {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const brandColor = "rgb(21, 87, 82)";

  const [entities, setEntities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedEntity, setSelectedEntity] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [groupName, setGroupName] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        // Fetch all companies in this group
        const companies = await getCompaniesByGroup(groupId);
        setEntities(companies);

        // Fetch group name for breadcrumb
        try {
          const groupRes = await api.get(`/group/get/${groupId}`);
          setGroupName(groupRes.data?.data?.group_name || "Group");
        } catch (err) {
          console.error("Error fetching group name:", err);
          setGroupName("Group");
        }
      } catch (err) {
        console.error("LoadData error:", err?.response || err);
        setError("Error loading data");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [groupId]);

  const onOpenFolders = (entity) => {
    if (!entity?._id || !groupId) return;
    navigate(`/groups/${groupId}/entities/${entity._id}/folders`, {
      state: {
        groupName,
        companyName: entity.company_name,
      },
    });
  };

  const handleEntityCreated = async () => {
    try {
      const companies = await getCompaniesByGroup(groupId);
      setEntities(companies);
    } catch (err) {
      console.error("Error refreshing entities:", err?.response || err);
    }
  };

  const handleEntityUpdated = async () => {
    try {
      const companies = await getCompaniesByGroup(groupId);
      setEntities(companies);
    } catch (err) {
      console.error("Error refreshing entities:", err?.response || err);
    }
  };

  // Actions
  const onView = (entity) => {
    setSelectedEntity(entity);
    setIsViewOpen(true);
  };

  const onEdit = (entity) => {
    setSelectedEntity(entity);
    setIsEditOpen(true);
  };

  const onDelete = async (entity) => {
    if (!entity?._id) {
      setError("Invalid entity. Missing company ID.");
      return;
    }
    if (!groupId) {
      setError("Missing group ID in route.");
      return;
    }
    if (!window.confirm(`Delete "${entity.company_name}"? This cannot be undone.`)) return;

    try {
      setBusyId(entity._id);
      await deleteCompanyByGroup(groupId, entity._id);
      // Optimistically remove from UI
      setEntities((prev) => prev.filter((x) => x._id !== entity._id));
    } catch (e) {
      console.error("Delete error:", e);
      setError(e?.response?.data?.message || e?.message || "Failed to delete entity");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="w-full p-4 md:p-8">
      <div className="bg-white shadow-md rounded-xl p-4 sm:p-6 md:p-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <FiFolder className="text-2xl" style={{ color: brandColor }} />
          <h1 className="text-2xl font-bold" style={{ color: brandColor }}>
            Entity
          </h1>
        </div>

        {/* Breadcrumb */}
        <div className="mb-6">
          <span className="text-orange-500">Groups</span>
          <span className="text-orange-500 mx-2">{">"}</span>
          <span className="text-orange-500">{groupName}</span>
        </div>

        {/* Header with Create Button */}
        <div className="flex justify-between items-center mb-6">
          <div />
          <button
            className="px-4 py-2 rounded text-white flex items-center gap-2"
            style={{ background: brandColor }}
            onClick={() => {
              setError(null);
              setIsCreateOpen(true);
            }}
          >
            <FiFolder />
            Create Entity
          </button>
        </div>

        {loading ? (
          <p>Loading entities...</p>
        ) : error ? (
          <p className="text-red-600">{error}</p>
        ) : (
          <table className="min-w-[820px] w-full text-sm">
            <thead>
              <tr style={{ background: "rgba(21, 87, 82, 0.08)" }}>
                <Th brandColor={brandColor}>No.</Th>
                <Th brandColor={brandColor}>Group Name</Th>
                <Th brandColor={brandColor}>Company Name</Th>
                <Th brandColor={brandColor}>Constitution</Th>
                <Th brandColor={brandColor}>Created Date</Th>
                <Th brandColor={brandColor} center>
                  Actions
                </Th>
              </tr>
            </thead>
            <tbody>
              {entities.map((entity, idx) => (
                <tr key={entity._id || idx} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{idx + 1}</td>

                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <FiFolder className="text-lg" style={{ color: brandColor }} />
                      <span>{groupName}</span>
                    </div>
                  </td>

                  <td className="py-3 px-4" style={{ color: brandColor }}>
                    {entity.company_name}
                  </td>

                  <td className="py-3 px-4">{entity.constitution}</td>
                  <td className="py-3 px-4">{formatDate(entity.createdAt || entity.created_at)}</td>

                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-3">
                      <IconBtn
                        title="Open folders"
                        onClick={() => onOpenFolders(entity)}
                        disabled={busyId === entity._id}
                        color={brandColor}
                      >
                        <FiArrowRight />
                      </IconBtn>

                      <IconBtn
                        title="View entity"
                        onClick={() => onView(entity)}
                        disabled={busyId === entity._id}
                        color={brandColor}
                      >
                        <FiEye />
                      </IconBtn>

                      <IconBtn
                        title="Edit entity"
                        onClick={() => onEdit(entity)}
                        disabled={busyId === entity._id}
                        color={brandColor}
                      >
                        <FiEdit2 />
                      </IconBtn>

                      <IconBtn
                        title="Delete entity"
                        onClick={() => onDelete(entity)}
                        disabled={busyId === entity._id}
                        color="#dc2626"
                      >
                        <FiTrash2 />
                      </IconBtn>
                    </div>
                  </td>
                </tr>
              ))}
              {entities.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-gray-500">
                    No entities found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Create Entity Modal */}
      {isCreateOpen && (
        <CreateEntityModal
          groupId={groupId}
          onClose={() => setIsCreateOpen(false)}
          onCreated={handleEntityCreated}
        />
      )}

      {/* Edit Entity Modal */}
      {isEditOpen && selectedEntity && (
        <CreateEntityModal
          groupId={groupId}
          entity={selectedEntity}
          isEdit={true}
          onClose={() => {
            setIsEditOpen(false);
            setSelectedEntity(null);
          }}
          onCreated={handleEntityUpdated}
        />
      )}

      {/* View Entity Modal */}
      {isViewOpen && selectedEntity && (
        <ViewEntityModal
          entity={selectedEntity}
          onClose={() => {
            setIsViewOpen(false);
            setSelectedEntity(null);
          }}
        />
      )}
    </div>
  );
}

// View Entity Modal Component
function ViewEntityModal({ entity, onClose }) {
  const brandColor = "#155752";

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">Entity Details</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Company Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-4" style={{ color: brandColor }}>
                Company Information
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-600">Company Name</label>
                  <p className="text-gray-900">{entity.company_name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">Constitution</label>
                  <p className="text-gray-900">{entity.constitution}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">PAN Number</label>
                  <p className="text-gray-900">{entity.panNumber}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">GST Number</label>
                  <p className="text-gray-900">{entity.gstNumber}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">Nature of Business</label>
                  <p className="text-gray-900">{entity.natureOfBusiness}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">Business Hours</label>
                  <p className="text-gray-900">
                    {entity.businessHrsFrom} - {entity.businessHrsTo}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4" style={{ color: brandColor }}>
                Address
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-600">Address</label>
                  <p className="text-gray-900">{entity.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Promoters */}
          {entity.promoters && entity.promoters.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-4" style={{ color: brandColor }}>
                Promoters
              </h3>
              <div className="space-y-4">
                {entity.promoters.map((promoter, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                    <h4 className="font-medium mb-3">Promoter {index + 1}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-600">Name</label>
                        <p className="text-gray-900">{promoter.promoter_name}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-600">Email</label>
                        <p className="text-gray-900">{promoter.promoter_email}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-600">Mobile</label>
                        <p className="text-gray-900">{promoter.promoter_mobile}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-600">Date of Birth</label>
                        <p className="text-gray-900">{formatDate(promoter.promoter_dob)}</p>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-600">Address</label>
                        <p className="text-gray-900">{promoter.promoter_address}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Finance Heads */}
          {entity.finance && entity.finance.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-4" style={{ color: brandColor }}>
                Finance Heads
              </h3>
              <div className="space-y-4">
                {entity.finance.map((finance, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                    <h4 className="font-medium mb-3">Finance Head {index + 1}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-600">Name</label>
                        <p className="text-gray-900">{finance.financeHeadName}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-600">Mobile</label>
                        <p className="text-gray-900">{finance.financeHeadMobile}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Th({ children, brandColor, center }) {
  return (
    <th
      className={`py-3 px-4 ${center ? "text-center" : "text-left"}`}
      style={{ color: brandColor, fontWeight: 700 }}
    >
      {children}
    </th>
  );
}

function IconBtn({ title, onClick, disabled, children, color }) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      onClick={onClick}
      disabled={disabled}
      className={`p-2 rounded hover:bg-gray-100 ${
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
      }`}
      style={{ color: color || "inherit" }}
    >
      <span className="text-lg">{children}</span>
    </button>
  );
}

function formatDate(value) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}
