
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";

import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/Dashboard";
import Groups from "./pages/Groups";
import GroupDetails from "./pages/GroupDetails";
import Users from "./pages/Users";
import Updates from "./pages/Updates";
import Login from "./pages/Login";
import Entity from "./pages/Entity";

import FoldersPage from "./pages/FoldersPage";
import CategoryFiles from "./pages/CategoryFiles";
import IncomeTaxFiles from "./pages/IncomeTaxFiles";
import LoginCreds from "./pages/LoginCreds";

import "./index.css";

// Protected Route wrapper
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

// Custom Logout Hook
export function useLogout() {
  const navigate = useNavigate();
  return () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("isLoggedIn");
    navigate("/login", { replace: true });
  };
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Public */}
        <Route path="/login" element={<Login />} />

        {/* Protected */}
        <Route element={<AdminLayout />}>
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/groups"
            element={
              <ProtectedRoute>
                <Groups />
              </ProtectedRoute>
            }
          />
          <Route
            path="/groups/:groupId"
            element={
              <ProtectedRoute>
                <Entity />
              </ProtectedRoute>
            }
          />
          <Route
            path="/entity/:entityId"
            element={
              <ProtectedRoute>
                <GroupDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="/users"
            element={
              <ProtectedRoute>
                <Users />
              </ProtectedRoute>
            }
          />
          <Route
            path="/updates"
            element={
              <ProtectedRoute>
                <Updates />
              </ProtectedRoute>
            }
          />

          {/* Folders listing for a company */}
          <Route
            path="/groups/:groupId/entities/:companyId/folders"
            element={
              <ProtectedRoute>
                <FoldersPage />
              </ProtectedRoute>
            }
          />

          {/* Generic category files (Company KYC, Promoter KYC, GST, Others, MIS Reports, etc.) */}
          <Route
            path="/groups/:groupId/entities/:companyId/folders/:categoryName"
            element={
              <ProtectedRoute>
                <CategoryFiles />
              </ProtectedRoute>
            }
          />

          {/* Specialized pages (if you want custom UIs) */}
          <Route
            path="/groups/:groupId/entities/:companyId/folders/income-tax"
            element={
              <ProtectedRoute>
                <IncomeTaxFiles />
              </ProtectedRoute>
            }
          />
          <Route
            path="/groups/:groupId/entities/:companyId/folders/login-creds"
            element={
              <ProtectedRoute>
                <LoginCreds />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
