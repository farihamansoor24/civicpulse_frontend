import { useEffect, useRef } from "react";
import gsap from "gsap";

export function useDashboardAnimations(isLoading, filterDeps = []) {
  const containerRef = useRef(null);
  const initialPlayed = useRef(false);

  // Header & Stats sirf 1 baar mount par animate hon
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gsap-fade-up",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
      initialPlayed.current = true;
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Issue cards tab animate hon jab loading khatam ho ya filter badle
  useEffect(() => {
    if (isLoading) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gsap-issue-card",
        { y: 18, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.45,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [isLoading, ...filterDeps]);

  return containerRef;
}