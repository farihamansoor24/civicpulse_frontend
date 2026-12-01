import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  // "login" | "forgot" | "reset"
  const [mode, setMode] = useState("login");

  // Login state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Forgot & Reset password state
  const [resetEmail, setResetEmail] = useState("");
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Shared feedback state
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const switchMode = (nextMode, prefillEmail = "") => {
    setMode(nextMode);
    setError("");
    setMessage("");
    if (prefillEmail) {
      setResetEmail(prefillEmail);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { email, password });
      // console.log("Login successful:", data);
      login(data.user, data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const targetEmail = resetEmail.trim() || email.trim();
      const { data } = await api.post("/auth/forgot-password", {
        email: targetEmail,
      });
      setResetEmail(targetEmail);
      setMessage(
        data?.message ||
          "If an account exists for that email, a password reset code or link has been sent."
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not send password reset instructions."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post("/auth/reset-password", {
        email: resetEmail.trim() || undefined,
        token: token.trim(),
        password: newPassword,
      });
      setEmail(resetEmail.trim() || email);
      setPassword("");
      setToken("");
      setNewPassword("");
      setConfirmPassword("");
      setMode("login");
      setMessage(
        data?.message || "Password reset successful. Please sign in with your new password."
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to reset password. Check your reset code or token."
      );
    } finally {
      setLoading(false);
    }
  };

  // Instant demo login for hackathon judges
  const quickDemoLogin = (role) => {
    login(
      {
        name: role === "admin" ? "City Supervisor" : "Ayesha Khan",
        email: `${role}@demo.com`,
        role,
      },
      "demo-token"
    );
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full p-8 rounded-2xl shadow-md">
        {mode === "login" && (
          <>
            <h2 className="text-2xl font-bold text-slate-900">Welcome Back</h2>
            <p className="text-sm text-slate-500 mt-1">
              Sign in to report or manage civic issues
            </p>
          </>
        )}

        {mode === "forgot" && (
          <>
            <h2 className="text-2xl font-bold text-slate-900">Forgot Password</h2>
            <p className="text-sm text-slate-500 mt-1">
              Enter your email and we&apos;ll send you reset instructions
            </p>
          </>
        )}

        {mode === "reset" && (
          <>
            <h2 className="text-2xl font-bold text-slate-900">Reset Password</h2>
            <p className="text-sm text-slate-500 mt-1">
              Enter your reset token/code and choose a new password
            </p>
          </>
        )}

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

        {mode === "login" && (
          <form onSubmit={handleLoginSubmit} className="space-y-4 mt-5">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-slate-600">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => switchMode("forgot", email)}
                  className="text-xs text-amber-600 font-semibold hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-semibold py-2.5 rounded-lg text-sm"
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>
        )}

        {mode === "forgot" && (
          <form onSubmit={handleForgotSubmit} className="space-y-4 mt-5">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Account Email
              </label>
              <input
                type="email"
                required
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-semibold py-2.5 rounded-lg text-sm"
            >
              {loading ? "Sending..." : "Send Reset Instructions"}
            </button>

            <div className="flex items-center justify-between text-xs pt-1">
              <button
                type="button"
                onClick={() => switchMode("reset", resetEmail)}
                className="text-amber-600 font-semibold hover:underline"
              >
                Already have a reset token?
              </button>
              <button
                type="button"
                onClick={() => switchMode("login")}
                className="text-slate-500 hover:text-slate-700 font-medium"
              >
                Back to Login
              </button>
            </div>
          </form>
        )}

        {mode === "reset" && (
          <form onSubmit={handleResetSubmit} className="space-y-4 mt-5">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Email (optional if token is self-contained)
              </label>
              <input
                type="email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Reset Token / OTP Code
              </label>
              <input
                type="text"
                required
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Paste reset token or code"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                New Password
              </label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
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
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-semibold py-2.5 rounded-lg text-sm"
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>

            <div className="flex items-center justify-between text-xs pt-1">
              <button
                type="button"
                onClick={() => switchMode("forgot", resetEmail)}
                className="text-amber-600 font-semibold hover:underline"
              >
                Resend Code
              </button>
              <button
                type="button"
                onClick={() => switchMode("login")}
                className="text-slate-500 hover:text-slate-700 font-medium"
              >
                Back to Login
              </button>
            </div>
          </form>
        )}

        <p className="text-xs text-center text-slate-500 mt-5">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="text-amber-600 font-semibold hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}