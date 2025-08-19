"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import Link from "next/link";

export default function ProductCard({ product }) {
  const imgRef = useRef(null);
  const shimmerRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    const img = imgRef.current;
    const shimmer = shimmerRef.current;

    // Initial subtle pop-in (when mounting)
    gsap.from(el, {
      opacity: 0,
      y: 40,
      duration: 0.6,
      ease: "power3.out",
      delay: 0.1,
    });

    function handleEnter() {
      // Scale image up smoothly
      gsap.to(img, { scale: 1.1, duration: 0.5, ease: "power3.out" });
      // Shimmer sweep animation
      gsap.fromTo(
        shimmer,
        { x: "-120%" },
        { x: "120%", duration: 1, ease: "power1.inOut" }
      );
      // Lift card and increase shadow
      gsap.to(el, {
        y: -10,
        boxShadow: "0 20px 40px rgba(255, 215, 0, 0.4)",
        duration: 0.5,
        ease: "power3.out",
      });
    }

    function handleLeave() {
      // Reset image scale
      gsap.to(img, { scale: 1, duration: 0.5, ease: "power3.out" });
      // Reset card position and shadow
      gsap.to(el, {
        y: 0,
        boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
        duration: 0.5,
        ease: "power3.out",
      });
    }

    el.addEventListener("mouseenter", handleEnter);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mouseenter", handleEnter);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <article
      ref={cardRef}
      className="product-card bg-white rounded-xl overflow-hidden shadow-md cursor-pointer relative"
      tabIndex={-1}
    >
      <Link href={`/products/${product.id}`} className="block focus:outline-none">
        <div className="h-64 relative overflow-hidden rounded-t-xl">
          <img
            ref={imgRef}
            src={product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-500 ease-in-out"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
          {/* Shimmer overlay */}
          <div
            ref={shimmerRef}
            className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100"
            style={{ transform: "translateX(-120%)" }}
          />
        </div>
        <div className="p-6">
          <h3 className="text-xl font-semibold text-gray-900 transition-colors duration-300 group-hover:text-amber-600">
            {product.title}
          </h3>
          <p className="mt-2 text-lg font-medium text-gray-700">${product.price.toFixed(2)}</p>
        </div>
      </Link>
    </article>
  );
}
