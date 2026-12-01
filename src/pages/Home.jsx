import { useEffect, useRef, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  ArrowBigUp,
  Wrench,
  MapPin,
  Clock,
  Users,
  Menu,
  X,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

gsap.registerPlugin(ScrollTrigger);

const HERO_SLIDES = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1920&q=80",
    tag: "Urban Infrastructure & Roads",
    caption: "Real-time reporting for damaged roads, potholes, and traffic hazards",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1920&q=80",
    tag: "Streetlighting & Public Safety",
    caption: "Fast civic response for dark lanes, power faults, and safety concerns",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80",
    tag: "Municipal & Community Action",
    caption: "Transparent status tracking from Open report to verified Resolution",
  },
];

export default function LandingPage() {
  const { user } = useAuth();
  const pageRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  // Auto-advance background slider every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Animate background slide transition with GSAP
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gsap-bg-slide",
        { opacity: 0.35, scale: 1.07 },
        { opacity: 1, scale: 1, duration: 1.1, ease: "power2.out" }
      );
    }, pageRef);

    return () => ctx.revert();
  }, [activeSlide]);

  // Initial page & scroll animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-nav", {
        y: -30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      });

      gsap.from(".gsap-hero", {
        y: 35,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",
        delay: 0.15,
      });

      gsap.from(".gsap-hero-card", {
        x: 40,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        delay: 0.35,
      });

      gsap.to(".gsap-float", {
        y: -10,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.from(".gsap-about", {
        scrollTrigger: {
          trigger: "#about",
          start: "top 80%",
        },
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });

      gsap.from(".gsap-step", {
        scrollTrigger: {
          trigger: "#how-it-works",
          start: "top 80%",
        },
        y: 40,
        opacity: 0,
        duration: 0.75,
        stagger: 0.18,
        ease: "power3.out",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  if (user) {
    return (
      <Navigate
        to={"/dashboard"}
        replace
      />
    );
  }

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <div ref={pageRef} className="min-h-screen bg-slate-950 text-slate-100 scroll-smooth">
      {/* ================= 1. HEADER / NAVBAR ================= */}
      <header className="gsap-nav sticky top-0 z-50 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 text-xl font-bold tracking-tight">
            <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30">
              <ShieldAlert className="w-5 h-5 text-amber-400" />
            </div>
            <span>
              Civic<span className="text-amber-400">Pulse</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#hero" className="hover:text-amber-400 transition">
              Home
            </a>
            <a href="#about" className="hover:text-amber-400 transition">
              About
            </a>
            <a href="#how-it-works" className="hover:text-amber-400 transition">
              How It Works
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-5 py-2.5 text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl shadow-lg shadow-amber-500/20 transition"
            >
              Get Started
            </Link>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:bg-slate-900"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 px-6 py-4 space-y-3">
            <a
              href="#hero"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm text-slate-300 hover:text-amber-400"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm text-slate-300 hover:text-amber-400"
            >
              About
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm text-slate-300 hover:text-amber-400"
            >
              How It Works
            </a>
            <div className="pt-3 border-t border-slate-800 flex gap-3">
              <Link
                to="/login"
                className="flex-1 text-center py-2 text-sm font-medium bg-slate-800 rounded-lg"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="flex-1 text-center py-2 text-sm font-semibold bg-amber-500 text-slate-950 rounded-lg"
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* ================= 2. HERO SECTION WITH BACKGROUND SLIDER ================= */}
      <section
        id="hero"
        className="relative overflow-hidden py-20 md:py-28 border-b border-slate-900 min-h-[580px] flex items-center"
      >
        {/* Background Image Layer */}
        <img
          key={currentSlide.id}
          src={currentSlide.image}
          alt={currentSlide.tag}
          className="gsap-bg-slide absolute inset-0 w-full h-full object-cover object-center z-0 pointer-events-none"
        />

        {/* Dark Gradient Overlay for High Text Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/65 z-10 pointer-events-none" />

        {/* Foreground Content */}
        <div className="relative z-20 max-w-7xl w-full mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <div className="gsap-hero inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-500/30 px-3.5 py-1.5 rounded-full mb-6 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{currentSlide.tag}</span>
            </div>

            <h1 className="gsap-hero text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
              Report Civic Issues.{" "}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                Accelerate Real Fixes.
              </span>
            </h1>

            <p className="gsap-hero text-slate-300 text-base sm:text-lg mt-6 max-w-2xl leading-relaxed">
              CivicPulse connects residents and maintenance teams on one transparent board—log neighborhood problems, upvote urgent priorities, and track every resolution in real time.
            </p>

            <div className="gsap-hero flex flex-wrap items-center gap-4 mt-8">
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3.5 rounded-xl text-sm shadow-lg shadow-amber-500/25 transition"
              >
                <span>Report an Issue</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-white font-semibold px-6 py-3.5 rounded-xl text-sm backdrop-blur-sm transition"
              >
                Access Workspace
              </Link>
            </div>

            {/* Slider Controls & Active Slide Caption */}
            <div className="gsap-hero mt-10 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 max-w-2xl">
              <p className="text-xs text-slate-300">{currentSlide.caption}</p>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Previous slide"
                  className="p-2 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-1.5">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeSlide
                          ? "w-7 bg-amber-400"
                          : "w-2 bg-slate-600 hover:bg-slate-500"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Next slide"
                  className="p-2 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 transition"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Animated Preview Card */}
          <div className="lg:col-span-5 gsap-hero-card">
            <div className="gsap-float bg-slate-900/85 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Live Triage Preview
                </span>
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                  Real-Time Sync
                </span>
              </div>

              <div className="bg-slate-950/85 border border-slate-800 p-4 rounded-xl">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-slate-400">Water & Power</span>
                  <span className="px-2 py-0.5 rounded bg-red-500/15 text-red-400 font-semibold">
                    High Severity
                  </span>
                </div>
                <p className="font-semibold text-sm text-white">
                  Main water pipeline leak near Block 13-D
                </p>
                <div className="flex items-center justify-between mt-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" /> Gulshan-e-Iqbal
                  </span>
                  <span className="text-amber-400 font-semibold">▲ 24 Upvotes</span>
                </div>
              </div>

              <div className="bg-slate-950/85 border border-slate-800 p-4 rounded-xl">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-slate-400">Road & Traffic</span>
                  <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 font-semibold">
                    In Progress
                  </span>
                </div>
                <p className="font-semibold text-sm text-white">
                  Streetlight repair along main school lane
                </p>
                <div className="flex items-center justify-between mt-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-400" /> Assigned to Team
                  </span>
                  <span className="text-emerald-400 font-semibold">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3. ABOUT SECTION ================= */}
      <section id="about" className="py-20 md:py-24 border-b border-slate-900 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="gsap-about">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              About CivicPulse
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2 leading-tight">
              Built to Bridge the Gap Between Citizens and Maintenance Teams
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
              Traditional complaint logs often disappear into spreadsheets without visibility. CivicPulse replaces scattered phone calls with a structured Kanban workflow where every reported issue is categorized, prioritized by community upvotes, and tracked until resolved.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 gsap-about">
            <div className="bg-slate-900/70 border border-slate-800 p-6 rounded-2xl">
              <Users className="w-6 h-6 text-amber-400 mb-3" />
              <h3 className="font-bold text-base">Citizen-Driven Priority</h3>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Residents upvote shared neighborhood issues so high-impact hazards rise straight to the top.
              </p>
            </div>

            <div className="bg-slate-900/70 border border-slate-800 p-6 rounded-2xl">
              <Wrench className="w-6 h-6 text-amber-400 mb-3" />
              <h3 className="font-bold text-base">Accountable Resolution</h3>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Dedicated maintenance admins move tickets smoothly through Open, In Progress, and Resolved columns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4. HOW IT WORKS SECTION ================= */}
      <section id="how-it-works" className="py-20 md:py-24 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Simple 3-Step Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">How It Works</h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              From reporting a street hazard to closing the maintenance ticket—every step is fast and transparent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="gsap-step bg-slate-900 border border-slate-800 p-7 rounded-2xl relative">
              <span className="text-xs font-extrabold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
                Step 01
              </span>
              <div className="w-11 h-11 rounded-xl bg-slate-800 flex items-center justify-center mt-5 mb-4">
                <CheckCircle2 className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="text-lg font-bold">Sign Up & Log an Issue</h3>
              <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                Create a citizen account, enter the issue title, pick a category and severity level, and tag the exact location.
              </p>
            </div>

            <div className="gsap-step bg-slate-900 border border-slate-800 p-7 rounded-2xl relative">
              <span className="text-xs font-extrabold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
                Step 02
              </span>
              <div className="w-11 h-11 rounded-xl bg-slate-800 flex items-center justify-center mt-5 mb-4">
                <ArrowBigUp className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="text-lg font-bold">Community Upvotes Priority</h3>
              <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                Neighbors upvote critical issues so urgent water, road, or safety problems stand out immediately on the board.
              </p>
            </div>

            <div className="gsap-step bg-slate-900 border border-slate-800 p-7 rounded-2xl relative">
              <span className="text-xs font-extrabold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
                Step 03
              </span>
              <div className="w-11 h-11 rounded-xl bg-slate-800 flex items-center justify-center mt-5 mb-4">
                <Wrench className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="text-lg font-bold">Admin Triage & Resolution</h3>
              <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                Maintenance admins transition tickets from Open to In Progress and mark them Resolved once field work finishes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 5. FOOTER ================= */}
      <footer className="bg-slate-950 border-t border-slate-900 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold text-base">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            <span>
              Civic<span className="text-amber-400">Pulse</span>
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-400">
            <a href="#hero" className="hover:text-amber-400 transition">
              Home
            </a>
            <a href="#about" className="hover:text-amber-400 transition">
              About
            </a>
            <a href="#how-it-works" className="hover:text-amber-400 transition">
              How It Works
            </a>
            <Link to="/login" className="hover:text-amber-400 transition">
              Login
            </Link>
          </div>

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} CivicPulse. Built for Smarter Communities.
          </p>
        </div>
      </footer>
    </div>
  );
}