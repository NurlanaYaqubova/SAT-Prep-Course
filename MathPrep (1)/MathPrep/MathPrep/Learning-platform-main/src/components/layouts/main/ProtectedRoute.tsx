import React from "react";
import { Navigate } from "react-router";
import { useSelector } from "react-redux";
import type { RootState } from "../../../redux/store";

const ProtectedRoute = ({ children }: { children: React.ReactElement }) => {
  const token = useSelector((state: RootState) => state.authReducer.token);
  if (!token) {
    return <Navigate to="/signin" replace />;
  }
  return children;
};

export default ProtectedRoute;
