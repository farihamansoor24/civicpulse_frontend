import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import api from "../api/axios";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const { token: paramToken } = useParams();

  // URL query (?token=...) ya route param (/reset-password/:token) se token lein
  const initialToken = searchParams.get("token") || paramToken || "";

  const [token, setToken] = useState(initialToken);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!token.trim()) {
      setError("Reset token ya code lazmi hai.");
      return;
    }

    if (password.length < 6) {
      setError("New Password should be 6 characters minimum.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords are'nt matching.");
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post(`/auth/reset-password/${token}`, {
        token: token.trim(),
        password,
      });

      setMessage(
        data?.message || "Password has been reset successfully."
      );

      // 2 second baad automatically Login page par redirect
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(
        err.response?.data?.message || "Password could'nt be reset."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full p-8 rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold text-slate-900">Reset Password</h2>
        <p className="text-sm text-slate-500 mt-1">
          Apna naya password set karein taake aap dubara sign in kar sakein
        </p>

        {error && (
          <p className="bg-red-50 text-red-600 text-xs p-3 rounded-lg mt-4 border border-red-200">
            {error}
          </p>
        )}

        {message && (
          <p className="bg-emerald-50 text-emerald-700 text-xs p-3 rounded-lg mt-4 border border-emerald-200">
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 mt-5">
          {/* Agar URL mein token pehle se majood nahi hai to field dikhayein */}
          {!initialToken && (
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Reset Token / OTP Code
              </label>
              <input
                type="text"
                required
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Email mein mila hua code ya token likhein"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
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
              placeholder="Kam az kam 6 characters"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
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
              placeholder="Password dubara likhein"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-semibold py-2.5 rounded-lg text-sm"
          >
            {loading ? "Updating Password..." : "Update Password"}
          </button>
        </form>

        <p className="text-xs text-center text-slate-500 mt-5">
          Remembered Password?{" "}
          <Link to="/login" className="text-amber-600 font-semibold hover:underline">
            Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}