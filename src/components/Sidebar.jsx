import { Link, useLocation } from "react-router-dom";

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();
  const brandColor = "rgba(21, 87, 82, 1)";

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-20 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 h-full w-64 bg-white border-r z-30 transform transition-transform duration-200
          ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        {/* Logo */}
        <div className="p-4 flex justify-center border-b">
          <img
            src="/logo.jpeg" // Make sure logo.jpeg is in public folder
            alt="TOSBS Logo"
            className="h-12 object-contain"
          />
        </div>

        {/* Profile Section - Compact Centered Box */}
        <div className="flex justify-center border-b bg-gray-100 py-100">
          <div>
            {/* Local image from public folder */}
            <img
              src="/admin.png" // This will work if the file is in public/admin.png
              alt="Admin Profile"
              className="w-12 h-12 rounded-full mb-1 border border-gray-300 object-cover"
            />
            {/* Admin Name */}
            <h2 className="text-xs font-semibold">TOSB</h2>
            {/* Role */}
            <p className="text-[10px] text-gray-500">Administrator</p>
          </div>
        </div>


        {/* Navigation */}
        <nav className="p-4 space-y-2">
          <Link
            to="/dashboard"
            className={`flex items-center gap-3 p-2 rounded ${location.pathname === "/dashboard"
                ? "bg-green-100 text-green-900"
                : "hover:bg-gray-100"
              }`}
          >
            <div
              className="w-8 h-8 flex items-center justify-center rounded"
              style={{ background: brandColor }}
            >
              <i className="fas fa-th text-white text-sm"></i>
            </div>
            Dashboard
          </Link>


          <Link
            to="/groups"
            className={`flex items-center gap-3 p-2 rounded ${location.pathname === "/groups" ? "bg-green-100 text-green-900" : "hover:bg-gray-100"
              }`}
          >
            <div
              className="w-8 h-8 flex items-center justify-center rounded"
              style={{ background: brandColor }}
            >
              <i className="fas fa-folder text-white text-sm"></i>
            </div>
            Groups
          </Link>

          <Link
            to="/users"
            className={`flex items-center gap-3 p-2 rounded ${location.pathname === "/users" ? "bg-green-100 text-green-900" : "hover:bg-gray-100"
              }`}
          >
            <div
              className="w-8 h-8 flex items-center justify-center rounded"
              style={{ background: brandColor }}
            >
              <i className="fas fa-user text-white text-sm"></i>
            </div>
            Users
          </Link>

          <Link
            to="/updates"
            className={`flex items-center gap-3 p-2 rounded ${location.pathname === "/updates" ? "bg-green-100 text-green-900" : "hover:bg-gray-100"
              }`}
          >
            <div
              className="w-8 h-8 flex items-center justify-center rounded"
              style={{ background: brandColor }}
            >
              <i className="fas fa-bell text-white text-sm"></i>
            </div>
            Updates
          </Link>
        </nav>
      </aside>
    </>
  );
}

