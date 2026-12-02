import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import gsap from "gsap";
import { ArrowLeft, ShieldAlert, KeyRound } from "lucide-react";
import api from "../api/axios";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const { token: paramToken } = useParams();
  const cardRef = useRef(null);

  // Extract token from URL query (?token=...) or route param (/reset-password/:token)
  const initialToken = searchParams.get("token") || paramToken || "";

  const [token, setToken] = useState(initialToken);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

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
    setMessage("");

    if (!token.trim()) {
      setError("Reset token or code is required.");
      return;
    }

    if (password.length < 6) {
      setError("New password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post(`/auth/reset-password/${token.trim()}`, {
        token: token.trim(),
        password,
      });

      setMessage(data?.message || "Password has been reset successfully.");

      setTimeout(() => {
        navigate("/login", { replace: true });
      }, 2000);
    } catch (err) {
      setError(
        err.response?.data?.message || "Password could not be reset."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div ref={cardRef} className="w-full max-w-md">
        {/* Back to Login Link */}
        <div className="mb-4">
          <Link
            to="/login"
            className="group relative inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to Login</span>
            <span className="absolute left-0 -bottom-0.5 h-[1.5px] w-0 bg-amber-400 group-hover:w-full transition-all duration-300" />
          </Link>
        </div>

        {/* Reset Password Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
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

          <h1 className="text-2xl font-bold text-slate-900">Reset Password</h1>
          <p className="text-xs text-slate-500 mt-1 mb-6">
            Enter a new password so you can sign back into your account.
          </p>

          {error && (
            <p className="bg-red-50 text-red-600 text-xs p-3 rounded-lg mb-4 border border-red-200">
              {error}
            </p>
          )}

          {message && (
            <p className="bg-emerald-50 text-emerald-700 text-xs p-3 rounded-lg mb-4 border border-emerald-200">
              {message}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!initialToken && (
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Reset Token / Code
                </label>
                <input
                  type="text"
                  required
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  placeholder="Enter reset token from your email"
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                New Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your new password"
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-950 disabled:opacity-60 font-semibold py-2.5 rounded-lg text-sm transition-all"
            >
              <KeyRound className="w-4 h-4" />
              <span>{loading ? "Updating Password..." : "Update Password"}</span>
            </button>
          </form>

          <p className="text-xs text-center text-slate-500 mt-6">
            Remembered your password?{" "}
            <Link
              to="/login"
              className="font-semibold text-amber-600 hover:text-amber-700 hover:underline"
            >
              Back to Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}