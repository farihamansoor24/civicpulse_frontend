import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ShieldAlert, PlusCircle, LogOut, UserPen } from "lucide-react";

export default function Navbar({ onOpenModal }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleReportClick = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (onOpenModal) {
      onOpenModal();
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const homePath = !user
    ? "/"
    : user.role === "admin"
    ? "/admin-dashboard"
    : "/user-dashboard";

  return (
    <nav className="bg-slate-900 text-white px-6 py-4 shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <Link to={homePath} className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <ShieldAlert className="text-amber-400 w-6 h-6" />
          <span>
            Civic<span className="text-amber-400">Pulse</span>
          </span>
        </Link>

        <div className="flex items-center gap-3">
          {(!user || user.role === "citizen") && (
            <button
              type="button"
              onClick={handleReportClick}
              className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold px-4 py-2 rounded-lg text-sm transition"
            >
              <PlusCircle className="w-4 h-4" />
              Report Issue
            </button>
          )}

          {user ? (
            <div className="flex items-center gap-3">
              <Link
                to="/profile"
                title="Edit Profile"
                className="flex items-center gap-1.5 text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 rounded-full transition"
              >
                <UserPen className="w-3.5 h-3.5 text-amber-400" />
                <span>{user.name}</span>
                <strong className="uppercase text-amber-400 ml-0.5">
                  ({user.role})
                </strong>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1 text-slate-300 hover:text-white text-sm px-2 py-1 transition"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-medium text-slate-200 hover:text-white"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 text-sm font-medium bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}