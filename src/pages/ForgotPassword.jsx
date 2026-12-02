import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ArrowLeft, ShieldAlert, Mail, Send } from "lucide-react";
import api from "../api/axios";

export default function ForgotPassword() {
  const cardRef = useRef(null);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });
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
    setMessage({ type: "", text: "" });
    setLoading(true);

    try {
      const { data } = await api.post("/auth/forgot-password", {
        email: email.trim(),
      });

      setMessage({
        type: "success",
        text:
          data.message ||
          "Password reset link has been sent to your email address.",
      });
      setEmail("");
    } catch (err) {
      setMessage({
        type: "error",
        text:
          err.response?.data?.message ||
          "Could not send reset link. Please check your email and try again.",
      });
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

        {/* Forgot Password Card */}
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

          <h1 className="text-2xl font-bold text-slate-900">Forgot Password</h1>
          <p className="text-xs text-slate-500 mt-1 mb-6">
            Enter your registered email address and we will send you a link to reset your password.
          </p>

          {message.text && (
            <p
              className={`text-xs p-3 rounded-lg mb-4 border ${
                message.type === "success"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-red-50 text-red-600 border-red-200"
              }`}
            >
              {message.text}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg pl-10 pr-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-950 disabled:opacity-60 font-semibold py-2.5 rounded-lg text-sm transition-all"
            >
              <Send className="w-4 h-4" />
              <span>{loading ? "Sending Link..." : "Send Reset Link"}</span>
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