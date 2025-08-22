import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import StatCard from "../components/StatCard";
import api from "../api/axiosInstance";

export default function Dashboard() {
  const navigate = useNavigate();
  const brandColor = "rgba(21, 87, 82, 1)";

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalGroups: 0,
    sentDocs: 0,
    updates: 0
  });

  const [groups, setGroups] = useState([]);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 4;

  const lastFetchRef = useRef(0);

  // ✅ Fetch Data (Counts + Groups together)
  const fetchDashboardData = async () => {
    try {
      const [countsRes, groupsRes] = await Promise.all([
        api.get("/admin/counts"),
        api.get("/group/get")
      ]);

      const groupsArr = Array.isArray(groupsRes.data.data) ? groupsRes.data.data : [];

      setStats({
        totalUsers: countsRes.data?.totalUsers ?? 0,
        totalGroups: countsRes.data?.totalGroups ?? groupsArr.length,
        sentDocs: countsRes.data?.sentDocs ?? 0,
        updates: countsRes.data?.updates ?? 0
      });

      setGroups(groupsArr);
      setError("");
      lastFetchRef.current = Date.now();
    } catch (err) {
      console.error("Dashboard fetch error:", err);
      setError(err?.message || "Failed to load dashboard data");
    }
  };

  // ✅ Load once on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    fetchDashboardData();
  }, [navigate]);

  // ✅ Revalidate on tab focus (debounced, 15s gap)
  useEffect(() => {
    const onFocus = () => {
      if (Date.now() - lastFetchRef.current > 15000) {
        fetchDashboardData();
      }
    };
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);

  const totalPages = Math.max(1, Math.ceil(groups.length / rowsPerPage));
  const currentGroups = groups.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="flex flex-col flex-1 w-full min-h-0">
      {/* Top bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg shadow"
        >
          Logout
        </button>
      </div>

      {/* Error message */}
      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 w-full">
        <StatCard title="Total Users" value={stats.totalUsers} bgColor="#3B82F6" icon="fas fa-users" />
        <StatCard title="Total Groups" value={stats.totalGroups} bgColor="#8B5CF6" icon="fas fa-layer-group" />
        <StatCard title="Sent Docs" value={stats.sentDocs} bgColor="#10B981" icon="fas fa-file-alt" />
        <StatCard title="Updates" value={stats.updates} bgColor="#F59E0B" icon="fas fa-bell" />
      </div>

      {/* Groups Table */}
      <div className="bg-white rounded-lg shadow overflow-x-auto w-full flex-1">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="text-left py-3 px-4">Group Name</th>
              <th className="text-left py-3 px-4">Promoter</th>
              <th className="text-left py-3 px-4">Contact</th>
              <th className="text-left py-3 px-4">Created</th>
              <th className="text-left py-3 px-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {currentGroups.map((g, idx) => (
              <tr key={g._id || idx} className={`${idx % 2 === 0 ? "bg-gray-50" : "bg-white"} hover:bg-gray-100`}>
                <td className="py-3 px-4">{g.group_name}</td>
                <td className="py-3 px-4">{g.promoter_name}</td>
                <td className="py-3 px-4">{g.promoter_mobile}</td>
                <td className="py-3 px-4">{new Date(g.createdAt).toLocaleDateString()}</td>
                <td className="py-3 px-4">
                  <button
                    className="py-1 px-3 rounded text-xs text-white"
                    style={{ background: brandColor }}
                    onClick={() => navigate(`/groups/${g._id}`)}
                  >
                    View Details
                  </button>
                </td>
              </tr>
            ))}
            {currentGroups.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-6 text-gray-500">
                  No groups found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-2 py-2">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded border hover:bg-gray-100 disabled:opacity-50"
          >
            ← Previous
          </button>
          {[...Array(totalPages)].map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToPage(idx + 1)}
              className={`px-3 py-1 rounded border hover:bg-gray-100 ${
                currentPage === idx + 1 ? "text-white" : ""
              }`}
              style={{ background: currentPage === idx + 1 ? brandColor : "transparent" }}
            >
              {idx + 1}
            </button>
          ))}
          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 rounded border hover:bg-gray-100 disabled:opacity-50"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
