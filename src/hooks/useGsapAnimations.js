import { useEffect, useRef } from "react";
import gsap from "gsap";

export function useDashboardAnimations(deps = []) {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header & Stats staggered entrance
      gsap.fromTo(
        ".gsap-fade-up",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      // 2. Issue cards staggered reveal
      gsap.fromTo(
        ".gsap-issue-card",
        { y: 22, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, deps);

  return containerRef;
}