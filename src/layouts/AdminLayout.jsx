import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50"> {/* h-screen makes it fill viewport height */}
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content */}
      <div className="flex flex-col flex-1 min-h-screen"> {/* min-h-screen keeps height full */}
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 w-full p-6"> {/* Full width + padding */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
