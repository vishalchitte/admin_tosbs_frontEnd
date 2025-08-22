// import { useEffect, useState } from "react";
// import { getAllProfiles, registerAdmin } from "../api/admin";

// export default function Users() {
//   const brandColor = "rgb(21, 87, 82)";

//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [isOpen, setIsOpen] = useState(false);
//   const [submitting, setSubmitting] = useState(false);

//   const [form, setForm] = useState({
//     first_name: "",
//     last_name: "",
//     email_id: "",
//     password: "",
//     mobile: "",
//     role: "Admin",
//   });

//   const loadUsers = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const result = await getAllProfiles();
//       const list = Array.isArray(result) ? result : result?.data || [];
//       setUsers(Array.isArray(list) ? list : []);
//     } catch (e) {
//       setError(e?.response?.data?.message || e?.message || "Failed to fetch users");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadUsers();
//   }, []);

//   const formatDate = (iso) => {
//     if (!iso) return "—";
//     const d = new Date(iso);
//     return isNaN(d.getTime()) ? "—" : d.toLocaleDateString();
//   };

//   const onChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const validate = () => {
//     if (!form.first_name.trim()) return "First name is required";
//     if (!form.last_name.trim()) return "Last name is required";
//     if (!/^[^\s@]+@[^\s@]+.[^\s@]+$/.test(form.email_id.trim())) return "Valid email is required";
//     if (!/^\d{7,15}$/.test(String(form.mobile).trim())) return "Valid mobile (7–15 digits) is required";
//     if (!form.role) return "Role is required";
//     if (form.password.length < 6) return "Password must be at least 6 characters";
//     return "";
//   };

//   const submit = async (e) => {
//     e.preventDefault();
//     const v = validate();
//     if (v) {
//       setError(v);
//       return;
//     }
//     setSubmitting(true);
//     setError("");
//     try {
//       await registerAdmin({
//         first_name: form.first_name.trim(),
//         last_name: form.last_name.trim(),
//         email_id: form.email_id.trim(),
//         password: form.password,
//         mobile: String(form.mobile).trim(),
//         role: form.role,
//       });
//       setIsOpen(false);
//       setForm({
//         first_name: "",
//         last_name: "",
//         email_id: "",
//         password: "",
//         mobile: "",
//         role: "Admin",
//       });
//       await loadUsers();
//     } catch (e2) {
//       setError(e2?.response?.data?.message || "Failed to create admin");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="flex flex-col flex-1 w-full min-h-0 p-6">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
//         <h2 className="text-2xl font-bold">Users</h2>
//         <button
//           onClick={() => { setError(""); setIsOpen(true); }}
//           className="px-4 py-2 rounded text-white"
//           style={{ background: brandColor }}
//         >
//           + Create Admin
//         </button>
//       </div>

//       text
//       {error && !isOpen && (
//         <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>
//       )}

//       <div className="bg-white rounded-lg shadow overflow-x-auto w-full flex-1">
//         <table className="min-w-[900px] w-full text-sm">
//           <thead className="bg-gray-100 text-gray-700">
//             <tr>
//               <th className="text-left py-3 px-4 font-semibold">No.</th>
//               <th className="text-left py-3 px-4 font-semibold">Name</th>
//               <th className="text-left py-3 px-4 font-semibold">Mobile Number</th>
//               <th className="text-left py-3 px-4 font-semibold">Email</th>
//               <th className="text-left py-3 px-4 font-semibold">Role</th>
//               <th className="text-left py-3 px-4 font-semibold">Created At</th>
//             </tr>
//           </thead>
//           <tbody>
//             {loading ? (
//               <tr>
//                 <td colSpan={6} className="py-6 text-center text-gray-500">
//                   Loading users...
//                 </td>
//               </tr>
//             ) : users.length === 0 ? (
//               <tr>
//                 <td colSpan={6} className="py-6 text-center text-gray-500">
//                   No users found
//                 </td>
//               </tr>
//             ) : (
//               users.map((u, idx) => {
//                 const name = u.name || `${u.first_name || ""} ${u.last_name || ""}`.trim() || "—";
//                 const email = u.email || u.email_id || "—";
//                 const mobile = u.mobile || u.phone || "—";
//                 const role = u.role || u.user_role || "—";
//                 const createdAt = u.createdAt || u.created_at || u.created_on;

//                 return (
//                   <tr
//                     key={u._id || u.id || idx}
//                     className={`${idx % 2 === 0 ? "bg-gray-50" : "bg-white"} hover:bg-gray-100`}
//                   >
//                     <td className="py-3 px-4">{idx + 1}</td>
//                     <td className="py-3 px-4 flex items-center gap-2">
//                       <i className="fas fa-user text-gray-600 text-lg" />
//                       {name}
//                     </td>
//                     <td className="py-3 px-4">{mobile}</td>
//                     <td className="py-3 px-4">{email}</td>
//                     <td className="py-3 px-4">{role}</td>
//                     <td className="py-3 px-4">{formatDate(createdAt)}</td>
//                   </tr>
//                 );
//               })
//             )}
//           </tbody>
//         </table>
//       </div>

//       {isOpen && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
//           onClick={() => !submitting && setIsOpen(false)}
//         >
//           <div
//             className="bg-white p-6 rounded-lg w-full max-w-2xl shadow-lg"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="text-xl font-bold">Create Admin</h3>
//               <button
//                 onClick={() => !submitting && setIsOpen(false)}
//                 className="w-8 h-8 rounded-full border flex items-center justify-center"
//                 style={{ borderColor: brandColor, color: brandColor }}
//               >
//                 ×
//               </button>
//             </div>

//             {error && <div className="text-red-600 text-sm mb-2">{error}</div>}

//             <form onSubmit={submit} className="space-y-3">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <input name="first_name" placeholder="First Name" value={form.first_name} onChange={onChange} className="w-full border rounded p-2" />
//                 <input name="last_name" placeholder="Last Name" value={form.last_name} onChange={onChange} className="w-full border rounded p-2" />
//                 <input name="email_id" type="email" placeholder="Email" value={form.email_id} onChange={onChange} className="w-full border rounded p-2" />
//                 <input name="mobile" placeholder="Mobile" value={form.mobile} onChange={onChange} className="w-full border rounded p-2" inputMode="numeric" />
//                 <select name="role" value={form.role} onChange={onChange} className="w-full border rounded p-2 bg-white">
//                   <option value="Admin">Admin</option>
//                   <option value="Data-Entry">Data-Entry</option>
//                   <option value="RM">RM</option>
//                 </select>
//                 <input name="password" type="password" placeholder="Password" value={form.password} onChange={onChange} className="w-full border rounded p-2" />
//               </div>

//               <div className="flex justify-center">
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="px-6 py-2 rounded text-white"
//                   style={{ background: brandColor, opacity: submitting ? 0.8 : 1 }}
//                 >
//                   {submitting ? "Creating..." : "Create"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { getAllProfiles, registerAdmin } from "../api/admin";

export default function Users() {
  const brandColor = "rgb(21, 87, 82)";

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Keep one error string but scope its usage carefully
  const [error, setError] = useState("");

  const [isOpen, setIsOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email_id: "",
    password: "",
    mobile: "",
    role: "Admin",
  });

  // Helper to coerce backend responses into a plain array
  const coerceToArray = (res) => {
    if (Array.isArray(res)) return res;
    if (Array.isArray(res?.data)) return res.data;
    if (Array.isArray(res?.profiles)) return res.profiles;
    if (Array.isArray(res?.result)) return res.result;
    if (Array.isArray(res?.items)) return res.items;
    return [];
    // If your backend shape is known, prefer exact access, e.g. return res.data
  };

  const loadUsers = async () => {
    setLoading(true);
    // Only clear list-level errors here to avoid wiping form errors
    setError("");
    try {
      // Add a cache-buster in case any proxy/browser caches GET responses
      const result = await getAllProfiles({ t: Date.now() });
      const list = coerceToArray(result);
      setUsers(list);
    } catch (e) {
      setUsers([]);
      setError(e?.response?.data?.message || e?.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatDate = (iso) => {
    if (!iso) return "—";
    const d = new Date(iso);
    return isNaN(d.getTime()) ? "—" : d.toLocaleDateString();
  };

  const onChange = (e) => {
    const { name } = e.target;
    let { value } = e.target;
    if (name === "mobile") {
      // accept digits only for mobile
      value = String(value).replace(/\D/g, "");
    }
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!form.first_name.trim()) return "First name is required";
    if (!form.last_name.trim()) return "Last name is required";
    // FIX: dot must be escaped
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email_id.trim())) return "Valid email is required";
    if (!/^\d{7,15}$/.test(String(form.mobile).trim())) return "Valid mobile (7–15 digits) is required";
    if (!form.role) return "Role is required";
    if (form.password.length < 6) return "Password must be at least 6 characters";
    return "";
  };

  const resetForm = () => {
    setForm({
      first_name: "",
      last_name: "",
      email_id: "",
      password: "",
      mobile: "",
      role: "Admin",
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (v) {
      setError(v);
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const payload = {
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        email_id: form.email_id.trim(),
        password: form.password,
        mobile: String(form.mobile).trim(),
        role: form.role,
      };

      // Create admin
      const created = await registerAdmin(payload);

      // Optional optimistic insert if API returns the new user record
      // Safely coerce the created object to a usable row (best effort)
      if (created && typeof created === "object") {
        // If created user structure is known (e.g., created.data or created.user), prefer exact access
        const maybeUser =
          created?.data ||
          created?.user ||
          created;

        if (maybeUser && (maybeUser._id || maybeUser.id || maybeUser.email || maybeUser.email_id)) {
          setUsers((prev) => [maybeUser, ...prev]);
        }
      }

      setIsOpen(false);
      resetForm();

      // Final truth from server (with cache-buster)
      await loadUsers();
    } catch (e2) {
      setError(e2?.response?.data?.message || "Failed to create admin");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 w-full min-h-0 p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold">Users</h2>
        <button
          onClick={() => {
            setError("");
            setIsOpen(true);
          }}
          className="px-4 py-2 rounded text-white"
          style={{ background: brandColor }}
        >
          + Create Admin
        </button>
      </div>

      {/* Remove stray "text" node; keep optional error banner for list errors */}
      {error && !isOpen && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>
      )}

      <div className="bg-white rounded-lg shadow overflow-x-auto w-full flex-1">
        <table className="min-w-[900px] w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="text-left py-3 px-4 font-semibold">No.</th>
              <th className="text-left py-3 px-4 font-semibold">Name</th>
              <th className="text-left py-3 px-4 font-semibold">Mobile Number</th>
              <th className="text-left py-3 px-4 font-semibold">Email</th>
              <th className="text-left py-3 px-4 font-semibold">Role</th>
              <th className="text-left py-3 px-4 font-semibold">Created At</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="py-6 text-center text-gray-500">
                  Loading users...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-6 text-center text-gray-500">
                  No users found
                </td>
              </tr>
            ) : (
              users.map((u, idx) => {
                const first = u.first_name ?? u.firstName ?? "";
                const last = u.last_name ?? u.lastName ?? "";
                const name = (u.name || `${first} ${last}`.trim()) || "—";
                const email = u.email || u.email_id || u.emailId || "—";
                const mobile = u.mobile || u.phone || u.phoneNumber || "—";
                const role = u.role || u.user_role || u.userRole || "—";
                const createdAt =
                  u.createdAt || u.created_at || u.created_on || u.createdDate || u.created;

                return (
                  <tr
                    key={u._id || u.id || u.userId || `${email}-${idx}`}
                    className={`${idx % 2 === 0 ? "bg-gray-50" : "bg-white"} hover:bg-gray-100`}
                  >
                    <td className="py-3 px-4">{idx + 1}</td>
                    <td className="py-3 px-4 flex items-center gap-2">
                      <i className="fas fa-user text-gray-600 text-lg" />
                      {name}
                    </td>
                    <td className="py-3 px-4">{mobile}</td>
                    <td className="py-3 px-4">{email}</td>
                    <td className="py-3 px-4">{role}</td>
                    <td className="py-3 px-4">{formatDate(createdAt)}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
          onClick={() => !submitting && setIsOpen(false)}
        >
          <div
            className="bg-white p-6 rounded-lg w-full max-w-2xl shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Create Admin</h3>
              <button
                onClick={() => !submitting && setIsOpen(false)}
                className="w-8 h-8 rounded-full border flex items-center justify-center"
                style={{ borderColor: brandColor, color: brandColor }}
              >
                ×
              </button>
            </div>

            {/* Show form errors inside modal */}
            {error && (
              <div className="text-red-600 text-sm mb-2">{error}</div>
            )}

            <form onSubmit={submit} className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  name="first_name"
                  placeholder="First Name"
                  value={form.first_name}
                  onChange={onChange}
                  className="w-full border rounded p-2"
                />
                <input
                  name="last_name"
                  placeholder="Last Name"
                  value={form.last_name}
                  onChange={onChange}
                  className="w-full border rounded p-2"
                />
                <input
                  name="email_id"
                  type="email"
                  placeholder="Email"
                  value={form.email_id}
                  onChange={onChange}
                  className="w-full border rounded p-2"
                />
                <input
                  name="mobile"
                  placeholder="Mobile"
                  value={form.mobile}
                  onChange={onChange}
                  className="w-full border rounded p-2"
                  inputMode="numeric"
                />
                <select
                  name="role"
                  value={form.role}
                  onChange={onChange}
                  className="w-full border rounded p-2 bg-white"
                >
                  <option value="Admin">Admin</option>
                  <option value="Data-Entry">Data-Entry</option>
                  <option value="RM">RM</option>
                </select>
                <input
                  name="password"
                  type="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={onChange}
                  className="w-full border rounded p-2"
                />
              </div>

              <div className="flex justify-center">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2 rounded text-white"
                  style={{ background: brandColor, opacity: submitting ? 0.8 : 1 }}
                >
                  {submitting ? "Creating..." : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
