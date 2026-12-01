import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Footer from "./Footer";

export default function ProtectedRoute({ children, allowedRole }) {
  const { user } = useAuth();

  // 1. Check if user is logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 2. Check role & redirect to dashboard if mismatched
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}