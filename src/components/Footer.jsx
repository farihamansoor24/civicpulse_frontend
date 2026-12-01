import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useAuth } from "../context/AuthContext";
import { ShieldAlert, MapPin, CheckCircle2 } from "lucide-react";

export default function Footer() {
  const { user } = useAuth();
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gsap-footer-col",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const navLinks = user
    ? [
        { label: "Issue Board", to: "/dashboard" },
        { label: "Edit Profile", to: "/profile" },
      ]
    : [
        { label: "Home", to: "/" },
        { label: "Login", to: "/login" },
        { label: "Sign Up", to: "/signup" },
      ];

  const categories = [
    "Road & Traffic",
    "Water & Power",
    "Sanitation",
    "Safety",
  ];

  return (
    <footer
      ref={footerRef}
      className="bg-slate-950 text-slate-300 border-t border-slate-800/80 mt-14"
    >
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Summary */}
          <div className="gsap-footer-col md:col-span-2 space-y-3">
            <Link
              to={user ? "/dashboard" : "/"}
              className="group inline-flex items-center gap-2.5 text-lg font-bold text-white tracking-tight"
            >
              <div className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 group-hover:bg-amber-500/20 transition-all">
                <ShieldAlert className="text-amber-400 w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
              </div>
              <span>
                Civic<span className="text-amber-400">Pulse</span>
              </span>
            </Link>

            <p className="text-xs text-slate-400 max-w-md leading-relaxed">
              Neighborhood issue reporting and maintenance triage board built to
              connect residents with local maintenance teams for faster civic
              resolution.
            </p>

            <div className="inline-flex items-center gap-2 text-xs text-slate-400 pt-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Community Maintenance &amp; Triage Portal</span>
            </div>
          </div>

          {/* Quick Links with Animated Underline */}
          <div className="gsap-footer-col space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group relative inline-block text-slate-300 hover:text-amber-400 transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="absolute left-0 -bottom-0.5 h-[1.5px] w-0 bg-amber-400 group-hover:w-full transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tracked Categories */}
          <div className="gsap-footer-col space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Tracked Categories
            </h3>
            <ul className="space-y-2 text-xs text-slate-400">
              {categories.map((cat) => (
                <li
                  key={cat}
                  className="group flex items-center gap-2 hover:text-slate-200 transition-colors cursor-default"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-500/80 group-hover:text-amber-400 group-hover:scale-110 transition-all shrink-0" />
                  <span>{cat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="gsap-footer-col mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CivicPulse. All rights reserved.</p>
          <p className="text-slate-400">
            Real-time resident reporting &amp; maintenance workflow
          </p>
        </div>
      </div>
    </footer>
  );
}