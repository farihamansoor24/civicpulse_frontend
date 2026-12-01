import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, allowedRole }) {
  const { user } = useAuth();

  // 1. Check if user is logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 2. Check role & redirect to correct dashboard if mismatched
  if (allowedRole && user.role !== allowedRole) {
    const redirectPath = "dashboard";
    return <Navigate to={redirectPath} replace />;
  }

  return children;
}