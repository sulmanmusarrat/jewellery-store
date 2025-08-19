// components/PageWrapper.jsx
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function PageWrapper({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    // Make sure element is rendered before animating
    if (ref.current) {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
      );
    }
  }, []);

  return (
    <div ref={ref} className="will-change-transform">
      {children}
    </div>
  );
}
