import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { UserContext } from "../context/userContext";

// Full-page loading skeleton while auth resolves
const AuthLoadingScreen = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="flex flex-col items-center gap-3">
      <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      <p className="text-sm text-slate-400">Loading...</p>
    </div>
  </div>
);

const PrivateRoute = ({ allowedRoles }) => {
  const { user, loading } = useContext(UserContext);

  // Wait for auth check to finish before making any routing decision
  if (loading) return <AuthLoadingScreen />;

  // Not logged in at all
  if (!user) return <Navigate to="/login" replace />;

  // Logged in but wrong role - redirect to their correct dashboard
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return user.role === "admin"
      ? <Navigate to="/admin/dashboard" replace />
      : <Navigate to="/user/dashboard" replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;
