import { useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { useAuth } from "../context/AuthContext";
import { ShieldAlert, PlusCircle, LogOut, UserPen, LayoutDashboard } from "lucide-react";

export default function Navbar({ onOpenModal }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const navRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power2.out", clearProps: "transform" }
      );
    }, navRef);

    return () => ctx.revert();
  }, []);

  const handleReportClick = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (onOpenModal) onOpenModal();
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const homePath = user ? "/dashboard" : "/";

  return (
    <nav
      ref={navRef}
      className="bg-slate-950/95 backdrop-blur-md text-white px-6 py-3.5 border-b border-slate-800/80 shadow-lg sticky top-0 z-40"
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Brand Logo with Icon Tilt */}
        <Link
          to={homePath}
          className="group flex items-center gap-2.5 text-xl font-bold tracking-tight"
        >
          <div className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 group-hover:bg-amber-500/20 transition-all">
            <ShieldAlert className="text-amber-400 w-5 h-5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
          </div>
          <span>
            Civic<span className="text-amber-400">Pulse</span>
          </span>
        </Link>

        {/* Navigation Links & Actions */}
        <div className="flex items-center gap-4">
          {user && (
            <Link
              to="/dashboard"
              className={`relative py-1 text-sm font-medium transition-colors flex items-center gap-1.5 group ${
                location.pathname === "/dashboard"
                  ? "text-amber-400"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Board</span>
              {/* Animated Underline */}
              <span
                className={`absolute left-0 -bottom-0.5 h-[2px] bg-amber-400 transition-all duration-300 ${
                  location.pathname === "/dashboard"
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          )}

          {(!user || user.role === "citizen") && (
            <button
              type="button"
              onClick={handleReportClick}
              className="group flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-4 py-2 rounded-lg text-sm shadow-md shadow-amber-500/10 hover:shadow-amber-500/25 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <PlusCircle className="w-4 h-4 transition-transform duration-300 group-hover:rotate-90" />
              <span>Report Issue</span>
            </button>
          )}

          {user ? (
            <div className="flex items-center gap-3">
              {/* Profile Link Pill */}
              <Link
                to="/profile"
                title="Edit Profile"
                className={`group flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-full border transition-all duration-200 hover:-translate-y-0.5 ${
                  location.pathname === "/profile"
                    ? "bg-amber-500/15 border-amber-400 text-amber-300"
                    : "bg-slate-900 hover:bg-slate-800 border-slate-700 hover:border-amber-500/60 text-slate-200"
                }`}
              >
                <UserPen className="w-3.5 h-3.5 text-amber-400 transition-transform duration-200 group-hover:scale-110" />
                <span className="font-medium">{user.name}</span>
                <strong className="uppercase text-amber-400 text-[10px] tracking-wider">
                  ({user.role})
                </strong>
              </Link>

              {/* Logout Link with Underline & Slide */}
              <button
                type="button"
                onClick={handleLogout}
                className="group relative flex items-center gap-1.5 text-slate-300 hover:text-red-400 text-sm px-2 py-1 transition-colors"
              >
                <LogOut className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                <span>Logout</span>
                <span className="absolute left-2 right-2 -bottom-0.5 h-[1.5px] bg-red-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="group relative px-3 py-1.5 text-sm font-medium text-slate-200 hover:text-amber-400 transition-colors"
              >
                <span>Login</span>
                <span className="absolute left-3 right-3 bottom-0.5 h-[2px] bg-amber-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 text-sm font-semibold bg-slate-800 hover:bg-amber-500 hover:text-slate-950 rounded-lg border border-slate-700 hover:border-amber-400 transition-all duration-200 hover:-translate-y-0.5"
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