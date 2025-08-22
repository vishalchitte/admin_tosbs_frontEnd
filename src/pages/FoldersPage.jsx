
// import React, { useEffect, useMemo, useState } from "react";
// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import { FiFolder, FiArrowRight } from "react-icons/fi";
// import api from "../api/axiosInstance";

// const brandColor = "rgb(21, 87, 82)";

// // Exact order per your screenshot
// const CATEGORIES_ORDERED = [
//   "Promoter KYC",
//   "Login Creds",
//   "Income Tax",
//   "GST",
//   "Company KYC",
//   "Others",
//   "MIS Reports",
// ];

// export default function FoldersPage() {
//   const { groupId, companyId } = useParams();
//   const navigate = useNavigate();
//   const { state } = useLocation();

//   const [groupName, setGroupName] = useState(state?.groupName || "");
//   const [companyName, setCompanyName] = useState(state?.companyName || "");

//   useEffect(() => {
//     let ignore = false;
//     const fetchNamesIfNeeded = async () => {
//       try {
//         if (!groupName) {
//           const g = await api.get(`/group/get/${groupId}`);
//           if (!ignore) setGroupName(g?.data?.data?.group_name || "Group");
//         }
//         if (!companyName) {
//           const c = await api.get(`/company/get/${companyId}`);
//           if (!ignore) setCompanyName(c?.data?.data?.company_name || "Company");
//         }
//       } catch {
//         if (!ignore) {
//           if (!groupName) setGroupName("Group");
//           if (!companyName) setCompanyName("Company");
//         }
//       }
//     };
//     if (!groupName || !companyName) fetchNamesIfNeeded();
//     return () => { ignore = true; };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [groupId, companyId]);

//   const categories = useMemo(() => CATEGORIES_ORDERED, []);

//   const enabled = [
//     "Company KYC",
//     "Promoter KYC",
//     "Income Tax",
//     "Login Creds",
//     "GST",
//     "Others",
//     "MIS Reports",
//   ];

//   const slugFor = (label) => {
//     switch (label) {
//       case "Company KYC": return "company-kyc";
//       case "Promoter KYC": return "promoter-kyc";
//       case "Income Tax": return "income-tax";
//       case "Login Creds": return "login-creds";
//       case "MIS Reports": return "mis-reports";
//       case "GST": return "gst";
//       case "Others": return "others";
//       default: return encodeURIComponent(label);
//     }
//   };

//   const openCategory = (categoryName) => {
//     if (!enabled.includes(categoryName)) return;
//     const slug = slugFor(categoryName);
//     navigate(`/groups/${groupId}/entities/${companyId}/folders/${slug}`, {
//       state: { groupName, companyName, categoryName },
//     });
//   };

//   return (
//     <div className="w-full p-4 md:p-8">
//       <div className="bg-white shadow-md rounded-xl p-4 sm:p-6 md:p-8">
//         {/* Header */}
//         <div className="flex items-center gap-3 mb-2">
//           <FiFolder className="text-2xl" style={{ color: brandColor }} />
//           <h1 className="text-2xl font-bold" style={{ color: brandColor }}>
//             Groups
//           </h1>
//         </div>

//         {/* Breadcrumb: Group > Company */}
//         <div className="mb-6 flex items-center gap-2 text-sm">
//           <span
//             className="text-orange-500 hover:underline cursor-pointer"
//             onClick={() => navigate("/groups")}
//           >
//             {groupName || "Group"}
//           </span>
//           <span className="text-orange-500">{">"}</span>
//           <span
//             className="text-orange-500 hover:underline cursor-pointer"
//             onClick={() =>
//               navigate(`/groups/${groupId}/entities/${companyId}/folders`, {
//                 state: { groupName, companyName },
//               })
//             }
//           >
//             {companyName || "Company"}
//           </span>
//         </div>

//         {/* Table */}
//         <table className="min-w-[820px] w-full text-sm">
//           <thead>
//             <tr style={{ background: "rgba(21, 87, 82, 0.08)" }}>
//               <Th brandColor={brandColor}>No.</Th>
//               <Th brandColor={brandColor}>Document Category</Th>
//               <Th brandColor={brandColor} center>Actions</Th>
//             </tr>
//           </thead>

//         {/* Body with layout matching screenshot */}
//           <tbody>
//             {categories.map((label, idx) => {
//               const isActive = enabled.includes(label);
//               return (
//                 <tr
//                   key={label}
//                   className={idx % 2 === 1 ? "bg-gray-50" : ""}
//                   style={{ borderBottom: "1px solid #e5e7eb" }}
//                 >
//                   {/* No. */}
//                   <td className="py-5 px-4 w-16 align-middle">
//                     <span className="text-gray-700">{idx + 1}</span>
//                   </td>

//                   {/* Category with folder icon */}
//                   <td className="py-5 px-4 align-middle">
//                     <div className="flex items-center gap-6">
//                       <div
//                         className="flex items-center justify-center rounded-md"
//                         style={{ width: 68, height: 52, background: "transparent" }}
//                       >
//                         <FiFolder style={{ color: brandColor, width: 56, height: 40 }} />
//                       </div>
//                       <span className="text-lg text-gray-800">{label}</span>
//                     </div>
//                   </td>

//                   {/* Actions */}
//                   <td className="py-5 px-6 w-24 align-middle">
//                     <div className="flex items-center justify-end">
//                       <button
//                         type="button"
//                         aria-label={`Open ${label}`}
//                         title={isActive ? "Open" : "Disabled"}
//                         onClick={() => openCategory(label)}
//                         disabled={!isActive}
//                         className={`rounded p-2 ${
//                           isActive ? "hover:bg-gray-100 cursor-pointer" : "opacity-40 cursor-not-allowed"
//                         }`}
//                         style={{ color: brandColor }}
//                       >
//                         <FiArrowRight style={{ width: 24, height: 24 }} />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>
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
import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { FiFolder, FiArrowRight } from "react-icons/fi";
import api from "../api/axiosInstance";

const brandColor = "rgb(21, 87, 82)";

// Single source of truth: order, slug, enabled
const CATEGORY_CONFIG = [
  { label: "Promoter KYC", slug: "promoter-kyc", enabled: true },
  { label: "Login Creds", slug: "login-creds", enabled: true },
  { label: "Income Tax", slug: "income-tax", enabled: true },
  { label: "GST", slug: "gst", enabled: true },
  { label: "Company KYC", slug: "company-kyc", enabled: true },
  { label: "Others", slug: "others", enabled: true },
  { label: "MIS Reports", slug: "mis-reports", enabled: true },
];

export default function FoldersPage() {
  const { groupId, companyId } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();

  const [groupName, setGroupName] = useState(state?.groupName || "");
  const [companyName, setCompanyName] = useState(state?.companyName || "");

  // Memoize categories (keeps exact order above)
  const categories = useMemo(() => CATEGORY_CONFIG, []);

  // Consolidated API fetch with Promise.all
  useEffect(() => {
    let ignore = false;

    const fetchNames = async () => {
      try {
        const [g, c] = await Promise.all([
          !groupName ? api.get(`/group/get/${groupId}`) : Promise.resolve(null),
          !companyName ? api.get(`/company/get/${companyId}`) : Promise.resolve(null),
        ]);

        if (ignore) return;

        if (g) setGroupName(g?.data?.data?.group_name || "Group");
        if (c) setCompanyName(c?.data?.data?.company_name || "Company");
      } catch {
        if (ignore) return;
        if (!groupName) setGroupName("Group");
        if (!companyName) setCompanyName("Company");
      }
    };

    if (!groupName || !companyName) fetchNames();

    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groupId, companyId]);

  const openCategory = ({ label, slug, enabled }) => {
    if (!enabled) return;
    navigate(`/groups/${groupId}/entities/${companyId}/folders/${slug}`, {
      state: { groupName, companyName, categoryName: label },
    });
  };

  return (
    <div className="w-full p-4 md:p-8">
      <div className="bg-white shadow-md rounded-xl p-4 sm:p-6 md:p-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <FiFolder className="text-2xl" style={{ color: brandColor }} />
          <h1 className="text-2xl font-bold" style={{ color: brandColor }}>
            Groups
          </h1>
        </div>

        {/* Breadcrumb: Group > Company */}
        <div className="mb-6 flex items-center gap-2 text-sm">
          <span
            className="text-orange-500 hover:underline cursor-pointer"
            onClick={() => navigate("/groups")}
          >
            {groupName || "Group"}
          </span>
          <span className="text-gray-500">{">"}</span>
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
        </div>

        {/* Table */}
        <table className="min-w-[820px] w-full text-sm">
          <thead>
            <tr style={{ background: "rgba(21, 87, 82, 0.08)" }}>
              <Th brandColor={brandColor} scope="col">No.</Th>
              <Th brandColor={brandColor} scope="col">Document Category</Th>
              <Th brandColor={brandColor} center scope="col">Actions</Th>
            </tr>
          </thead>

          {/* Body with layout matching screenshot */}
          <tbody>
            {categories.map(({ label, slug, enabled }, idx) => (
              <tr
                key={label}
                className={idx % 2 === 1 ? "bg-gray-50" : ""}
                style={{ borderBottom: "1px solid #e5e7eb" }}
              >
                {/* No. */}
                <td className="py-5 px-4 w-16 align-middle">
                  <span className="text-gray-700">{idx + 1}</span>
                </td>

                {/* Category with folder icon */}
                <td className="py-5 px-4 align-middle">
                  <div className="flex items-center gap-6">
                    <div
                      className="flex items-center justify-center rounded-md"
                      style={{ width: 68, height: 52, background: "transparent" }}
                    >
                      <FiFolder style={{ color: brandColor, width: 56, height: 40 }} />
                    </div>
                    <span className="text-lg text-gray-800">{label}</span>
                  </div>
                </td>

                {/* Actions */}
                <td className="py-5 px-6 w-24 align-middle">
                  <div className="flex items-center justify-end">
                    <button
                      type="button"
                      aria-label={`Open ${label}`}
                      title={enabled ? "Open" : "Disabled"}
                      aria-disabled={!enabled}
                      onClick={() => openCategory({ label, slug, enabled })}
                      disabled={!enabled}
                      className={`rounded p-2 ${
                        enabled ? "hover:bg-gray-100 cursor-pointer" : "opacity-40 cursor-not-allowed"
                      }`}
                      style={{ color: brandColor }}
                    >
                      <FiArrowRight style={{ width: 24, height: 24 }} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Th({ children, brandColor, center, scope = "col" }) {
  return (
    <th
      scope={scope}
      className={`py-3 px-4 ${center ? "text-center" : "text-left"}`}
      style={{ color: brandColor, fontWeight: 700 }}
    >
      {children}
    </th>
  );
}
