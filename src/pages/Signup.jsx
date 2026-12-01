import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ArrowLeft, ShieldAlert, UserPlus } from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const cardRef = useRef(null);

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }
      );
    }, cardRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data } = await api.post("/auth/signup", form);
      login(data.user, data.token);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div ref={cardRef} className="w-full max-w-md">
        {/* Top Back to Home Link */}
        <div className="mb-4">
          <Link
            to="/"
            className="group relative inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to Home</span>
            <span className="absolute left-0 -bottom-0.5 h-[1.5px] w-0 bg-amber-400 group-hover:w-full transition-all duration-300" />
          </Link>
        </div>

        {/* Signup Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
          {/* Clickable Brand Logo -> Home */}
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-lg font-bold text-slate-900 mb-6"
          >
            <div className="p-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30">
              <ShieldAlert className="text-amber-500 w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
            </div>
            <span>
              Civic<span className="text-amber-500">Pulse</span>
            </span>
          </Link>

          <h1 className="text-2xl font-bold text-slate-900">Create Resident Account</h1>
          <p className="text-xs text-slate-500 mt-1 mb-6">
            Join your neighborhood board to report civic issues and upvote priorities.
          </p>

          {error && (
            <p className="text-xs text-red-600 bg-red-50 border border-red-200 p-3 rounded-lg mb-4">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Ayesha Khan"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                placeholder="Minimum 6 characters"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-950 disabled:opacity-60 font-semibold py-2.5 rounded-lg text-sm transition-all"
            >
              <UserPlus className="w-4 h-4" />
              <span>{loading ? "Creating Account..." : "Sign Up"}</span>
            </button>
          </form>

          <p className="text-xs text-center text-slate-500 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-amber-600 hover:text-amber-700 hover:underline"
            >
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}