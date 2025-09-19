import React from "react";
import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router";

const RequireAuth = ({ children }) => {
  const user = useSelector((state) => state.auth?.user);
  const location = useLocation();

  if (!user) {
    // not authenticated, redirect to login with return url
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default RequireAuth;
