import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ adminOnly = false, children }) => {
  // Get auth details from Redux store
  const { token, isAdmin } = useSelector((state) => state.auth);

  // 1. Check if user is logged in
  // If there is no token, send them to Login page
  if (!token) {
    return <Navigate to="/Auth/Login" replace />;
  }

  // 2. Check for Admin Access
  // If this route is for Admins only, but the user is NOT an admin, send them Home
  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  // 3. If everything is good, render the page
  // We return 'children' if they exist, otherwise we use <Outlet /> for nested routes
  return children ? children : <Outlet />;
};

export default ProtectedRoute;
