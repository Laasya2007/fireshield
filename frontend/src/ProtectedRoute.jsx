// src/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import useAuth from "./hooks/useAuth";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div style={{padding:20}}>Checking auth…</div>;

  console.log("ProtectedRoute: user:", user);
  if (!user) return <Navigate to="/login" replace />;
  if (user && user.email && !user.emailVerified) return <Navigate to="/verify" replace />;

  return children;
}
