// // import { useState, useEffect } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { FiArrowRight, FiEye, FiEdit2, FiTrash2, FiFolder } from "react-icons/fi";
// // import api from "../api/axiosInstance";

// // export default function Groups() {
// //   const brandColor = "rgb(21, 87, 82)";
// //   const navigate = useNavigate();

// //   const [groups, setGroups] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [busyId, setBusyId] = useState(null);

// //   const [isCreateOpen, setIsCreateOpen] = useState(false);
// //   const [isPreviewOpen, setIsPreviewOpen] = useState(false);
// //   const [previewData, setPreviewData] = useState(null);

// //   const [submitting, setSubmitting] = useState(false);
// //   const [error, setError] = useState("");

// //   const [formData, setFormData] = useState({
// //     group_name: "",
// //     promoter_name: "",
// //     promoter_mobile: "",
// //     promoter_email: "",
// //     promoter_dob: "",
// //     promoter_address: ""
// //   });

// //   useEffect(() => {
// //     const loadGroups = async () => {
// //       try {
// //         const res = await api.get("/group/get");
// //         const raw = Array.isArray(res.data?.data) ? res.data.data : [];
// //         setGroups(raw);
// //       } catch (err) {
// //         console.error("Failed to fetch groups", err);
// //         setError("Error loading groups");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     loadGroups();
// //   }, []);

// //   const onChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData((s) => ({ ...s, [name]: value }));
// //   };

// //   const validate = () => {
// //     if (!formData.group_name.trim()) return "Group Name is required";
// //     if (!formData.promoter_name.trim()) return "Promoter Name is required";
// //     if (!/^\d{7,15}$/.test(formData.promoter_mobile.trim())) return "Valid Contact No required";
// //     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.promoter_email.trim())) return "Valid Email required";
// //     if (!formData.promoter_dob) return "Date of Birth required";
// //     if (!formData.promoter_address.trim()) return "Address required";
// //     return "";
// //   };

// //   const handleCreateGroup = async (e) => {
// //     e.preventDefault();
// //     const v = validate();
// //     if (v) {
// //       setError(v);
// //       return;
// //     }
// //     setSubmitting(true);
// //     setError("");

// //     try {
// //       const res = await api.post("/group/create", formData);
// //       if (res.data?.data) {
// //         setGroups((prev) => [...prev, res.data.data]);
// //       }
// //       setFormData({
// //         group_name: "",
// //         promoter_name: "",
// //         promoter_mobile: "",
// //         promoter_email: "",
// //         promoter_dob: "",
// //         promoter_address: ""
// //       });
// //       setIsCreateOpen(false);
// //     } catch (err) {
// //       console.error("Create group error:", err);
// //       setError("Failed to create group");
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   };

// //   // Actions
// //   const onOpen = (g) => {
// //     navigate(`/groups/${g._id}`); // Fixed template literal
// //   };

// //   const onPreview = (g) => {
// //     setPreviewData(g);
// //     setIsPreviewOpen(true);
// //   };

// //   const onEdit = async (g) => {
// //     const newName = window.prompt("Rename group", g.group_name);
// //     if (!newName || newName.trim() === g.group_name) return;
// //     try {
// //       setBusyId(g._id);
// //       await api.put(`/group/${g._id}`, { ...g, group_name: newName.trim() }); // Fixed template literal
// //       setGroups((prev) =>
// //         prev.map((x) => (x._id === g._id ? { ...x, group_name: newName.trim() } : x))
// //       );
// //     } catch (e) {
// //       console.error(e);
// //       setError("Failed to update group");
// //     } finally {
// //       setBusyId(null);
// //     }
// //   };

// //   const onDelete = async (g) => {
// //     if (!window.confirm(`Delete "${g.group_name}"? This cannot be undone.`)) return;
// //     try {
// //       setBusyId(g._id);
// //       await api.delete(`/group/${g._id}`); // Fixed template literal
// //       setGroups((prev) => prev.filter((x) => x._id !== g._id));
// //     } catch (e) {
// //       console.error(e);
// //       setError("Failed to delete group");
// //     } finally {
// //       setBusyId(null);
// //     }
// //   };

// //   return (
// //     <div className="w-full p-4 md:p-8">
// //       <div className="bg-white shadow-md rounded-xl p-4 sm:p-6 md:p-8">
// //         <div className="flex justify-between items-center mb-6">
// //           <h2 className="text-2xl font-bold">Groups</h2>
// //           <button
// //             className="px-4 py-2 rounded text-white"
// //             style={{ background: brandColor }}
// //             onClick={() => {
// //               setError("");
// //               setIsCreateOpen(true);
// //             }}
// //           >
// //             + Create Group
// //           </button>
// //         </div>

// //         {loading ? (
// //           <p>Loading groups...</p>
// //         ) : (
// //           <table className="min-w-[820px] w-full text-sm">
// //             <thead>
// //               <tr style={{ background: "rgba(21, 87, 82, 0.08)" }}>
// //                 <Th brandColor={brandColor}>No.</Th>
// //                 <Th brandColor={brandColor}>Group Name</Th>
// //                 <Th brandColor={brandColor}>Member</Th>
// //                 <Th brandColor={brandColor}>Created Date</Th>
// //                 <Th brandColor={brandColor} center>Actions</Th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {groups.map((g, idx) => (
// //                 <tr key={g._id || idx} className="border-b hover:bg-gray-50">
// //                   <td className="py-3 px-4">{idx + 1}</td>

// //                   <td className="py-3 px-4">
// //                     <div className="flex items-center gap-2">
// //                       <FiFolder className="text-lg" style={{ color: brandColor }} />
// //                       <span>{g.group_name}</span>
// //                     </div>
// //                   </td>

// //                   <td className="py-3 px-4">{normalizeMembers(g)}</td>
// //                   <td className="py-3 px-4">{formatDate(g.createdAt || g.created_at || g.promoter_dob)}</td>

// //                   <td className="py-3 px-4">
// //                     <div className="flex items-center justify-center gap-3">
// //                       <IconBtn title="Open" onClick={() => onOpen(g)} disabled={busyId === g._id} color={brandColor}>
// //                         <FiArrowRight />
// //                       </IconBtn>
// //                       <IconBtn title="Preview" onClick={() => onPreview(g)} disabled={busyId === g._id} color={brandColor}>
// //                         <FiEye />
// //                       </IconBtn>
// //                       <IconBtn title="Edit" onClick={() => onEdit(g)} disabled={busyId === g._id} color={brandColor}>
// //                         <FiEdit2 />
// //                       </IconBtn>
// //                       <IconBtn title="Delete" onClick={() => onDelete(g)} disabled={busyId === g._id} color="#dc2626">
// //                         <FiTrash2 />
// //                       </IconBtn>
// //                     </div>
// //                   </td>
// //                 </tr>
// //               ))}
// //               {groups.length === 0 && (
// //                 <tr>
// //                   <td colSpan="5" className="text-center py-4 text-gray-500">
// //                     No groups found
// //                   </td>
// //                 </tr>
// //               )}
// //             </tbody>
// //           </table>
// //         )}
// //       </div>

// //       {/* Create Group Modal */}
// //       {isCreateOpen && (
// //         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
// //           <div className="bg-white p-6 rounded-lg w-full max-w-lg shadow-lg">
// //             <h3 className="text-lg font-bold mb-4">Create Group</h3>
// //             <form onSubmit={handleCreateGroup} className="space-y-3">
// //               <input type="text" name="group_name" placeholder="Group Name" value={formData.group_name} onChange={onChange} className="w-full border p-2 rounded" />
// //               <input type="text" name="promoter_name" placeholder="Promoter Name" value={formData.promoter_name} onChange={onChange} className="w-full border p-2 rounded" />
// //               <input type="text" name="promoter_mobile" placeholder="Promoter Mobile" value={formData.promoter_mobile} onChange={onChange} className="w-full border p-2 rounded" />
// //               <input type="email" name="promoter_email" placeholder="Promoter Email" value={formData.promoter_email} onChange={onChange} className="w-full border p-2 rounded" />
// //               <input type="date" name="promoter_dob" value={formData.promoter_dob} onChange={onChange} className="w-full border p-2 rounded" />
// //               <textarea name="promoter_address" placeholder="Promoter Address" value={formData.promoter_address} onChange={onChange} rows="3" className="w-full border p-2 rounded" />
// //               {error && <p className="text-red-500 text-sm">{error}</p>}
// //               <div className="flex justify-end gap-2">
// //                 <button type="button" className="px-4 py-2 rounded bg-gray-300" onClick={() => setIsCreateOpen(false)} disabled={submitting}>
// //                   Cancel
// //                 </button>
// //                 <button type="submit" className="px-4 py-2 rounded text-white" style={{ background: brandColor }} disabled={submitting}>
// //                   {submitting ? "Creating..." : "Create"}
// //                 </button>
// //               </div>
// //             </form>
// //           </div>
// //         </div>
// //       )}

// //       {/* Preview Modal */}
// //       {isPreviewOpen && (
// //         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50" onClick={() => setIsPreviewOpen(false)}>
// //           <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg" onClick={(e) => e.stopPropagation()}>
// //             <div className="flex justify-between items-center mb-3">
// //               <h3 className="text-lg font-bold">Group Preview</h3>
// //               <button onClick={() => setIsPreviewOpen(false)} className="text-gray-500 hover:text-gray-700">✕</button>
// //             </div>
// //             {previewData ? (
// //               <div className="space-y-2 text-sm">
// //                 <div><span className="font-medium">Name:</span> {previewData.group_name}</div>
// //                 <div><span className="font-medium">Promoter:</span> {previewData.promoter_name}</div>
// //                 <div><span className="font-medium">Mobile:</span> {previewData.promoter_mobile}</div>
// //                 <div><span className="font-medium">Email:</span> {previewData.promoter_email}</div>
// //                 <div><span className="font-medium">DOB:</span> {formatDate(previewData.promoter_dob)}</div>
// //                 <div><span className="font-medium">Address:</span> {previewData.promoter_address}</div>
// //               </div>
// //             ) : (
// //               <p>Loading…</p>
// //             )}
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // function Th({ children, brandColor, center }) {
// //   return (
// //     <th
// //       className={`py-3 px-4 ${center ? "text-center" : "text-left"}`}
// //       style={{ color: brandColor, fontWeight: 700 }}
// //     >
// //       {children}
// //     </th>
// //   );
// // }

// // function IconBtn({ title, onClick, disabled, children, color }) {
// //   return (
// //     <button
// //       type="button"
// //       title={title}
// //       aria-label={title}
// //       onClick={onClick}
// //       disabled={disabled}
// //       className={`p-2 rounded hover:bg-gray-100 ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
// //       style={{ color: color || "inherit" }} // Added missing style prop
// //     >
// //       <span className="text-lg">{children}</span>
// //     </button>
// //   );
// // }

// // function normalizeMembers(g) {
// //   return g.membersCount ?? g.member_count ?? 0;
// // }

// // function formatDate(value) {
// //   if (!value) return "";
// //   const d = new Date(value);
// //   if (Number.isNaN(d.getTime())) return value;
// //   return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
// // }
// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { FiArrowRight, FiEye, FiEdit2, FiTrash2, FiFolder } from "react-icons/fi";
// import api from "../api/axiosInstance";

// export default function Groups() {
//   const brandColor = "rgb(21, 87, 82)";
//   const navigate = useNavigate();

//   const [groups, setGroups] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [busyId, setBusyId] = useState(null);

//   const [isCreateOpen, setIsCreateOpen] = useState(false);
//   const [isPreviewOpen, setIsPreviewOpen] = useState(false);
//   const [previewData, setPreviewData] = useState(null);

//   const [isUpdateOpen, setIsUpdateOpen] = useState(false);
//   const [updateData, setUpdateData] = useState({
//     _id: "",
//     group_name: "",
//     promoter_name: "",
//     promoter_mobile: "",
//     promoter_email: "",
//     promoter_dob: "",
//     promoter_address: "",
//   });

//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState("");

//   const [formData, setFormData] = useState({
//     group_name: "",
//     promoter_name: "",
//     promoter_mobile: "",
//     promoter_email: "",
//     promoter_dob: "",
//     promoter_address: "",
//   });

//   useEffect(() => {
//     const loadGroups = async () => {
//       try {
//         const res = await api.get("/group/get");
//         const raw = Array.isArray(res.data?.data) ? res.data.data : [];
//         setGroups(raw);
//       } catch (err) {
//         console.error("Failed to fetch groups", err);
//         setError("Error loading groups");
//       } finally {
//         setLoading(false);
//       }
//     };
//     loadGroups();
//   }, []);

//   const onChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((s) => ({ ...s, [name]: value }));
//   };

//   const validate = () => {
//     if (!formData.group_name.trim()) return "Group Name is required";
//     if (!formData.promoter_name.trim()) return "Promoter Name is required";
//     if (!/^\+?\d{7,15}$/.test(formData.promoter_mobile.trim())) return "Valid Contact No required";
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.promoter_email.trim())) return "Valid Email required";
//     if (!formData.promoter_dob) return "Date of Birth required";
//     if (!formData.promoter_address.trim()) return "Address required";
//     return "";
//   };

//   const handleCreateGroup = async (e) => {
//     e.preventDefault();
//     const v = validate();
//     if (v) {
//       setError(v);
//       return;
//     }
//     setSubmitting(true);
//     setError("");

//     try {
//       const res = await api.post("/group/create", formData);
//       if (res.data?.data) {
//         setGroups((prev) => [...prev, res.data.data]);
//       }
//       setFormData({
//         group_name: "",
//         promoter_name: "",
//         promoter_mobile: "",
//         promoter_email: "",
//         promoter_dob: "",
//         promoter_address: "",
//       });
//       setIsCreateOpen(false);
//     } catch (err) {
//       console.error("Create group error:", err);
//       setError("Failed to create group");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Actions
//   const onOpen = (g) => {
//     if (!g?._id) return;
//     navigate(`/groups/${g._id}`);
//   };

//   const onPreview = (g) => {
//     setPreviewData(g);
//     setIsPreviewOpen(true);
//   };

//   // EDIT: open Update modal prefilled (no backend call here)
//   const onEdit = (g) => {
//     setUpdateData({
//       _id: g._id,
//       group_name: g.group_name || "",
//       promoter_name: g.promoter_name || "",
//       promoter_mobile: g.promoter_mobile || "",
//       promoter_email: g.promoter_email || "",
//       promoter_dob: (g.promoter_dob || "").slice(0, 10),
//       promoter_address: g.promoter_address || "",
//     });
//     setIsUpdateOpen(true);
//   };

//   const onDelete = async (g) => {
//     if (!window.confirm(`Delete "${g.group_name}"? This cannot be undone.`)) return;
//     try {
//       setBusyId(g._id);
//       await api.delete(`/group/${g._id}`);
//       setGroups((prev) => prev.filter((x) => x._id !== g._id));
//     } catch (e) {
//       console.error(e);
//       setError("Failed to delete group");
//     } finally {
//       setBusyId(null);
//     }
//   };

//   return (
//     <div className="w-full p-4 md:p-8">
//       <div className="bg-white shadow-md rounded-xl p-4 sm:p-6 md:p-8">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-bold">Groups</h2>
//           <button
//             className="px-4 py-2 rounded text-white"
//             style={{ background: brandColor }}
//             onClick={() => {
//               setError("");
//               setIsCreateOpen(true);
//             }}
//           >
//             + Create Group
//           </button>
//         </div>

//         {error && !isCreateOpen && (
//           <div className="mb-4 rounded bg-red-50 text-red-700 px-3 py-2 text-sm">{error}</div>
//         )}

//         {loading ? (
//           <p>Loading groups...</p>
//         ) : (
//           <table className="min-w-[820px] w-full text-sm">
//             <thead>
//               <tr style={{ background: "rgba(21, 87, 82, 0.08)" }}>
//                 <Th brandColor={brandColor}>No.</Th>
//                 <Th brandColor={brandColor}>Group Name</Th>
//                 <Th brandColor={brandColor}>Member</Th>
//                 <Th brandColor={brandColor}>Created Date</Th>
//                 <Th brandColor={brandColor} center>
//                   Actions
//                 </Th>
//               </tr>
//             </thead>
//             <tbody>
//               {groups.map((g, idx) => (
//                 <tr key={g._id || idx} className="border-b hover:bg-gray-50">
//                   <td className="py-3 px-4">{idx + 1}</td>

//                   <td className="py-3 px-4">
//                     <div className="flex items-center gap-2">
//                       <FiFolder className="text-lg" style={{ color: brandColor }} />
//                       <span>{g.group_name}</span>
//                     </div>
//                   </td>

//                   <td className="py-3 px-4">{normalizeMembers(g)}</td>
//                   <td className="py-3 px-4">{formatDate(g.createdAt || g.created_at)}</td>

//                   <td className="py-3 px-4">
//                     <div className="flex items-center justify-center gap-3">
//                       <IconBtn title="Open" onClick={() => onOpen(g)} disabled={busyId === g._id} color={brandColor}>
//                         <FiArrowRight />
//                       </IconBtn>
//                       <IconBtn title="Preview" onClick={() => onPreview(g)} disabled={busyId === g._id} color={brandColor}>
//                         <FiEye />
//                       </IconBtn>
//                       <IconBtn title="Edit" onClick={() => onEdit(g)} disabled={busyId === g._id} color={brandColor}>
//                         <FiEdit2 />
//                       </IconBtn>
//                       <IconBtn title="Delete" onClick={() => onDelete(g)} disabled={busyId === g._id} color="#dc2626">
//                         <FiTrash2 />
//                       </IconBtn>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//               {groups.length === 0 && (
//                 <tr>
//                   <td colSpan="5" className="text-center py-4 text-gray-500">
//                     No groups found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         )}
//       </div>

//       {/* Create Group Modal */}
//       {isCreateOpen && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
//           <div className="bg-white p-6 rounded-lg w-full max-w-lg shadow-lg" onClick={(e) => e.stopPropagation()}>
//             <h3 className="text-lg font-bold mb-4">Create Group</h3>
//             <form onSubmit={handleCreateGroup} className="space-y-3">
//               <input type="text" name="group_name" placeholder="Group Name" value={formData.group_name} onChange={onChange} className="w-full border p-2 rounded" />
//               <input type="text" name="promoter_name" placeholder="Promoter Name" value={formData.promoter_name} onChange={onChange} className="w-full border p-2 rounded" />
//               <input type="text" name="promoter_mobile" placeholder="Promoter Mobile" value={formData.promoter_mobile} onChange={onChange} className="w-full border p-2 rounded" />
//               <input type="email" name="promoter_email" placeholder="Promoter Email" value={formData.promoter_email} onChange={onChange} className="w-full border p-2 rounded" />
//               <input type="date" name="promoter_dob" value={formData.promoter_dob} onChange={onChange} className="w-full border p-2 rounded" />
//               <textarea name="promoter_address" placeholder="Promoter Address" value={formData.promoter_address} onChange={onChange} rows="3" className="w-full border p-2 rounded" />
//               {error && <p className="text-red-500 text-sm">{error}</p>}
//               <div className="flex justify-end gap-2">
//                 <button type="button" className="px-4 py-2 rounded bg-gray-300" onClick={() => setIsCreateOpen(false)} disabled={submitting}>
//                   Cancel
//                 </button>
//                 <button type="submit" className="px-4 py-2 rounded text-white" style={{ background: brandColor }} disabled={submitting}>
//                   {submitting ? "Creating..." : "Create"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Preview Modal */}
//       {isPreviewOpen && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50" onClick={() => setIsPreviewOpen(false)}>
//           <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg" onClick={(e) => e.stopPropagation()}>
//             <div className="flex justify-between items-center mb-3">
//               <h3 className="text-lg font-bold">Group Preview</h3>
//               <button onClick={() => setIsPreviewOpen(false)} className="text-gray-500 hover:text-gray-700">✕</button>
//             </div>
//             {previewData ? (
//               <div className="space-y-2 text-sm">
//                 <div><span className="font-medium">Name:</span> {previewData.group_name}</div>
//                 <div><span className="font-medium">Promoter:</span> {previewData.promoter_name}</div>
//                 <div><span className="font-medium">Mobile:</span> {previewData.promoter_mobile}</div>
//                 <div><span className="font-medium">Email:</span> {previewData.promoter_email}</div>
//                 <div><span className="font-medium">DOB:</span> {formatDate(previewData.promoter_dob)}</div>
//                 <div><span className="font-medium">Address:</span> {previewData.promoter_address}</div>
//               </div>
//             ) : (
//               <p>Loading…</p>
//             )}
//           </div>
//         </div>
//       )}

//       {/* Update Group Modal (UI only) */}
//       {isUpdateOpen && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
//           <div className="bg-white p-6 rounded-lg w-full max-w-2xl shadow-lg" onClick={(e) => e.stopPropagation()}>
//             {/* Header */}
//             <div className="flex items-center justify-between mb-4">
//               <h3 className="text-2xl font-bold">Update Group</h3>
//               <button
//                 onClick={() => setIsUpdateOpen(false)}
//                 className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 grid place-items-center"
//                 aria-label="Close"
//                 title="Close"
//               >
//                 ✕
//               </button>
//             </div>

//             {/* Form */}
//             <form
//               onSubmit={(e) => {
//                 e.preventDefault();
//                 // TODO: connect backend here then refresh list
//                 // await api.put(`/group/${updateData._id}`, updateData);
//                 console.log("Update payload:", updateData);
//                 setIsUpdateOpen(false);
//               }}
//               className="space-y-5"
//             >
//               {/* Group Name */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Group Name</label>
//                 <input
//                   type="text"
//                   className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-200"
//                   value={updateData.group_name}
//                   onChange={(e) => setUpdateData((s) => ({ ...s, group_name: e.target.value }))}
//                 />
//               </div>

//               {/* Promoter / Contact */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Name Of Promotor</label>
//                   <input
//                     type="text"
//                     className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-200"
//                     value={updateData.promoter_name}
//                     onChange={(e) => setUpdateData((s) => ({ ...s, promoter_name: e.target.value }))}
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Contact No</label>
//                   <input
//                     type="tel"
//                     className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-200"
//                     value={updateData.promoter_mobile}
//                     onChange={(e) => setUpdateData((s) => ({ ...s, promoter_mobile: e.target.value }))}
//                   />
//                 </div>
//               </div>

//               {/* Email / DOB */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Email Id</label>
//                   <input
//                     type="email"
//                     className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-200"
//                     value={updateData.promoter_email}
//                     onChange={(e) => setUpdateData((s) => ({ ...s, promoter_email: e.target.value }))}
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
//                   <input
//                     type="date"
//                     className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-200"
//                     value={updateData.promoter_dob}
//                     onChange={(e) => setUpdateData((s) => ({ ...s, promoter_dob: e.target.value }))}
//                   />
//                 </div>
//               </div>

//               {/* Address */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Residential Address</label>
//                 <textarea
//                   rows={4}
//                   className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-200"
//                   value={updateData.promoter_address}
//                   onChange={(e) => setUpdateData((s) => ({ ...s, promoter_address: e.target.value }))}
//                 />
//               </div>

//               {/* Action */}
//               <div className="pt-2">
//                 <button
//                   type="submit"
//                   className="w-full h-12 rounded-md text-white font-medium"
//                   style={{ background: brandColor }}
//                 >
//                   Update
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// function Th({ children, brandColor, center }) {
//   return (
//     <th
//       className={`py-3 px-4 ${center ? "text-center" : "text-left"}`}
//       style={{ color: brandColor, fontWeight: 700 }}
//     >
//       {children}
//     </th>
//   );
// }

// function IconBtn({ title, onClick, disabled, children, color }) {
//   return (
//     <button
//       type="button"
//       title={title}
//       aria-label={title}
//       onClick={onClick}
//       disabled={disabled}
//       className={`p-2 rounded hover:bg-gray-100 ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
//       style={{ color: color || "inherit" }}
//     >
//       <span className="text-lg">{children}</span>
//     </button>
//   );
// }

// function normalizeMembers(g) {
//   const v = g?.membersCount ?? g?.member_count ?? 0;
//   const n = Number(v);
//   return Number.isFinite(n) ? n : 0;
// }

// function formatDate(value) {
//   if (!value) return "";
//   const d = new Date(value);
//   if (Number.isNaN(d.getTime())) return value;
//   return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
// }
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowRight, FiEye, FiEdit2, FiTrash2, FiFolder } from "react-icons/fi";
import api from "../api/axiosInstance";

// Helper to update a group via groupId + companyId
async function updateGroupByCompany(groupId, companyId, data) {
  if (!groupId || !companyId) throw new Error("Missing groupId or companyId");
  const url = `/group/update/${encodeURIComponent(groupId)}/${encodeURIComponent(companyId)}`;
  const res = await api.put(url, data);
  return res.data;
}

// Helper to fetch companies for a group and return a usable companyId
async function fetchCompanyIdForGroup(groupId) {
  // Uses existing company list endpoint
  const res = await api.get(`/company/get/${encodeURIComponent(groupId)}`);
  const data = res?.data;

  // Normalize to an array of companies
  const companies = Array.isArray(data)
    ? data
    : Array.isArray(data?.companies)
    ? data.companies
    : Array.isArray(data?.data)
    ? data.data
    : data?.data
    ? [data.data]
    : [];

  const first = companies.length > 0 ? companies[0] : null;
  // Return the best-guess id field
  return first?._id || first?.id || null;
}

export default function Groups() {
  const brandColor = "rgb(21, 87, 82)";
  const navigate = useNavigate();

  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewData, setPreviewData] = useState(null);

  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [updateData, setUpdateData] = useState({
    _id: "",           // groupId
    company_id: "",    // companyId tied to the group
    group_name: "",
    promoter_name: "",
    promoter_mobile: "",
    promoter_email: "",
    promoter_dob: "",
    promoter_address: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    group_name: "",
    promoter_name: "",
    promoter_mobile: "",
    promoter_email: "",
    promoter_dob: "",
    promoter_address: "",
  });

  useEffect(() => {
    const loadGroups = async () => {
      try {
        const res = await api.get("/group/get");
        const raw = Array.isArray(res.data?.data) ? res.data.data : [];
        setGroups(raw);
      } catch (err) {
        console.error("Failed to fetch groups", err);
        setError("Error loading groups");
      } finally {
        setLoading(false);
      }
    };
    loadGroups();
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setFormData((s) => ({ ...s, [name]: value }));
  };

  const validate = () => {
    if (!formData.group_name.trim()) return "Group Name is required";
    if (!formData.promoter_name.trim()) return "Promoter Name is required";
    if (!/^\+?\d{7,15}$/.test(formData.promoter_mobile.trim())) return "Valid Contact No required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.promoter_email.trim())) return "Valid Email required";
    if (!formData.promoter_dob) return "Date of Birth required";
    if (!formData.promoter_address.trim()) return "Address required";
    return "";
  };

  const handleCreateGroup = async (e) => {
    e.preventDefault();
    const v = validate();
    if (v) {
      setError(v);
      return;
    }
    setSubmitting(true);
    setError("");

    try {
      const res = await api.post("/group/create", formData);
      if (res.data?.data) {
        setGroups((prev) => [...prev, res.data.data]);
      }
      setFormData({
        group_name: "",
        promoter_name: "",
        promoter_mobile: "",
        promoter_email: "",
        promoter_dob: "",
        promoter_address: "",
      });
      setIsCreateOpen(false);
    } catch (err) {
      console.error("Create group error:", err);
      setError("Failed to create group");
    } finally {
      setSubmitting(false);
    }
  };

  // Actions
  const onOpen = (g) => {
    if (!g?._id) return;
    navigate(`/groups/${g._id}`);
  };

  const onPreview = (g) => {
    setPreviewData(g);
    setIsPreviewOpen(true);
  };

  // Open Update modal (auto-resolve missing IDs)
  const onEdit = async (g) => {
    try {
      let companyId = g.company_id || g.companyId || "";

      // If companyId is absent, fetch the first company for this group
      if (!companyId && g?._id) {
        companyId = await fetchCompanyIdForGroup(g._id);
      }

      if (!companyId) {
        alert("No company found for this group. Please create a company first.");
        return;
      }

      setUpdateData({
        _id: g._id,
        company_id: companyId,
        group_name: g.group_name || "",
        promoter_name: g.promoter_name || "",
        promoter_mobile: g.promoter_mobile || "",
        promoter_email: g.promoter_email || "",
        promoter_dob: (g.promoter_dob || "").slice(0, 10), // yyyy-mm-dd
        promoter_address: g.promoter_address || "",
      });
      setIsUpdateOpen(true);
    } catch (e) {
      console.error("Failed to prepare update modal:", e);
      alert("Unable to open update form. Try again.");
    }
  };

  const onDelete = async (g) => {
    if (!window.confirm(`Delete "${g.group_name}"? This cannot be undone.`)) return;
    try {
      setBusyId(g._id);
      await api.delete(`/group/${g._id}`);
      setGroups((prev) => prev.filter((x) => x._id !== g._id));
    } catch (e) {
      console.error(e);
      setError("Failed to delete group");
    } finally {
      setBusyId(null);
    }
  };

  // Submit Update (PUT /group/update/:groupId/:companyId)
  const submitUpdate = async (e) => {
    e.preventDefault();
    if (!updateData._id || !updateData.company_id) {
      alert("Missing groupId or companyId.");
      return;
    }
    setUpdating(true);
    try {
      const payload = {
        group_name: updateData.group_name,
        promoter_name: updateData.promoter_name,
        promoter_mobile: updateData.promoter_mobile,
        promoter_email: updateData.promoter_email,
        promoter_dob: updateData.promoter_dob,
        promoter_address: updateData.promoter_address,
      };

      await updateGroupByCompany(updateData._id, updateData.company_id, payload);

      // Optimistically update UI
      setGroups((prev) =>
        prev.map((x) => (x._id === updateData._id ? { ...x, ...payload } : x))
      );

      setIsUpdateOpen(false);
    } catch (err) {
      console.error("Update group error:", err);
      alert("Failed to update group");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="w-full p-4 md:p-8">
      <div className="bg-white shadow-md rounded-xl p-4 sm:p-6 md:p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Groups</h2>
          <button
            className="px-4 py-2 rounded text-white"
            style={{ background: brandColor }}
            onClick={() => {
              setError("");
              setIsCreateOpen(true);
            }}
          >
            + Create Group
          </button>
        </div>

        {error && !isCreateOpen && (
          <div className="mb-4 rounded bg-red-50 text-red-700 px-3 py-2 text-sm">{error}</div>
        )}

        {loading ? (
          <p>Loading groups...</p>
        ) : (
          <table className="min-w-[820px] w-full text-sm">
            <thead>
              <tr style={{ background: "rgba(21, 87, 82, 0.08)" }}>
                <Th brandColor={brandColor}>No.</Th>
                <Th brandColor={brandColor}>Group Name</Th>
                <Th brandColor={brandColor}>Member</Th>
                <Th brandColor={brandColor}>Created Date</Th>
                <Th brandColor={brandColor} center>
                  Actions
                </Th>
              </tr>
            </thead>
            <tbody>
              {groups.map((g, idx) => (
                <tr key={g._id || idx} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{idx + 1}</td>

                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <FiFolder className="text-lg" style={{ color: brandColor }} />
                      <span>{g.group_name}</span>
                    </div>
                  </td>

                  <td className="py-3 px-4">{normalizeMembers(g)}</td>
                  <td className="py-3 px-4">{formatDate(g.createdAt || g.created_at)}</td>

                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-3">
                      <IconBtn title="Open" onClick={() => onOpen(g)} disabled={busyId === g._id} color={brandColor}>
                        <FiArrowRight />
                      </IconBtn>
                      <IconBtn title="Preview" onClick={() => onPreview(g)} disabled={busyId === g._id} color={brandColor}>
                        <FiEye />
                      </IconBtn>
                      <IconBtn title="Edit" onClick={() => onEdit(g)} disabled={busyId === g._id} color={brandColor}>
                        <FiEdit2 />
                      </IconBtn>
                      <IconBtn title="Delete" onClick={() => onDelete(g)} disabled={busyId === g._id} color="#dc2626">
                        <FiTrash2 />
                      </IconBtn>
                    </div>
                  </td>
                </tr>
              ))}
              {groups.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-gray-500">
                    No groups found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Create Group Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-lg shadow-lg" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold mb-4">Create Group</h3>
            <form onSubmit={handleCreateGroup} className="space-y-3">
              <input type="text" name="group_name" placeholder="Group Name" value={formData.group_name} onChange={onChange} className="w-full border p-2 rounded" />
              <input type="text" name="promoter_name" placeholder="Promoter Name" value={formData.promoter_name} onChange={onChange} className="w-full border p-2 rounded" />
              <input type="text" name="promoter_mobile" placeholder="Promoter Mobile" value={formData.promoter_mobile} onChange={onChange} className="w-full border p-2 rounded" />
              <input type="email" name="promoter_email" placeholder="Promoter Email" value={formData.promoter_email} onChange={onChange} className="w-full border p-2 rounded" />
              <input type="date" name="promoter_dob" value={formData.promoter_dob} onChange={onChange} className="w-full border p-2 rounded" />
              <textarea name="promoter_address" placeholder="Promoter Address" value={formData.promoter_address} onChange={onChange} rows="3" className="w-full border p-2 rounded" />
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <div className="flex justify-end gap-2">
                <button type="button" className="px-4 py-2 rounded bg-gray-300" onClick={() => setIsCreateOpen(false)} disabled={submitting}>
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded text-white" style={{ background: brandColor }} disabled={submitting}>
                  {submitting ? "Creating..." : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {isPreviewOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50" onClick={() => setIsPreviewOpen(false)}>
          <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-bold">Group Preview</h3>
              <button onClick={() => setIsPreviewOpen(false)} className="text-gray-500 hover:text-gray-700">✕</button>
            </div>
            {previewData ? (
              <div className="space-y-2 text-sm">
                <div><span className="font-medium">Name:</span> {previewData.group_name}</div>
                <div><span className="font-medium">Promoter:</span> {previewData.promoter_name}</div>
                <div><span className="font-medium">Mobile:</span> {previewData.promoter_mobile}</div>
                <div><span className="font-medium">Email:</span> {previewData.promoter_email}</div>
                <div><span className="font-medium">DOB:</span> {formatDate(previewData.promoter_dob)}</div>
                <div><span className="font-medium">Address:</span> {previewData.promoter_address}</div>
              </div>
            ) : (
              <p>Loading…</p>
            )}
          </div>
        </div>
      )}

      {/* Update Group Modal */}
      {isUpdateOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-2xl shadow-lg" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold">Update Group</h3>
              <button
                onClick={() => setIsUpdateOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 grid place-items-center"
                aria-label="Close"
                title="Close"
              >
                ✕
              </button>
            </div>

            {/* Form */}
            <form onSubmit={submitUpdate} className="space-y-5">
              {/* Group Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Group Name</label>
                <input
                  type="text"
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-200"
                  value={updateData.group_name}
                  onChange={(e) => setUpdateData((s) => ({ ...s, group_name: e.target.value }))}
                />
              </div>

              {/* Promoter / Contact */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name Of Promotor</label>
                  <input
                    type="text"
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-200"
                    value={updateData.promoter_name}
                    onChange={(e) => setUpdateData((s) => ({ ...s, promoter_name: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Contact No</label>
                  <input
                    type="tel"
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-200"
                    value={updateData.promoter_mobile}
                    onChange={(e) => setUpdateData((s) => ({ ...s, promoter_mobile: e.target.value }))}
                  />
                </div>
              </div>

              {/* Email / DOB */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Id</label>
                  <input
                    type="email"
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-200"
                    value={updateData.promoter_email}
                    onChange={(e) => setUpdateData((s) => ({ ...s, promoter_email: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                  <input
                    type="date"
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-200"
                    value={updateData.promoter_dob}
                    onChange={(e) => setUpdateData((s) => ({ ...s, promoter_dob: e.target.value }))}
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Residential Address</label>
                <textarea
                  rows={4}
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-200"
                  value={updateData.promoter_address}
                  onChange={(e) => setUpdateData((s) => ({ ...s, promoter_address: e.target.value }))}
                />
              </div>

              {/* Action */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full h-12 rounded-md text-white font-medium disabled:opacity-60"
                  style={{ background: brandColor }}
                  disabled={updating}
                >
                  {updating ? "Updating..." : "Update"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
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
      className={`p-2 rounded hover:bg-gray-100 ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
      style={{ color: color || "inherit" }}
    >
      <span className="text-lg">{children}</span>
    </button>
  );
}

function normalizeMembers(g) {
  const v = g?.membersCount ?? g?.member_count ?? 0;
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

function formatDate(value) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}
