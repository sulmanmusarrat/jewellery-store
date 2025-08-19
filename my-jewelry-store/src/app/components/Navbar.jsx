"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const menuRef = useRef(null);

  // Close menu on Escape key
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // GSAP animation for menu
  useEffect(() => {
    if (!menuRef.current) return;

    if (open) {
      gsap.to(menuRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
        pointerEvents: "auto"
      });
    } else {
      gsap.to(menuRef.current, {
        y: -10,
        opacity: 0,
        duration: 0.25,
        ease: "power2.in",
        pointerEvents: "none"
      });
    }
  }, [open]);

  return (
    <header className=" w-full bg-white/95 backdrop-blur-sm sticky top-0 z-40 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 to-amber-600 text-white font-semibold">
                S
              </span>
              <span className="text-lg font-semibold tracking-tight">Suleman</span>
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex md:items-center md:space-x-6">
            <Link href="/" className="text-sm font-medium hover:text-amber-600">Home</Link>
            <Link href="/products" className="text-sm font-medium hover:text-amber-600">Collection</Link>
            <Link href="/about" className="text-sm font-medium hover:text-amber-600">About</Link>
            <Link href="/contact" className="text-sm font-medium hover:text-amber-600">Contact</Link>
            <Link href="/cart" className="text-sm font-medium hover:text-amber-600">Cart</Link>
            <button
              onClick={() => alert("Demo: open login")}
              className="ml-2 px-4 py-2 bg-amber-600 text-white rounded-md text-sm shadow-sm hover:opacity-95"
            >
              Sign in
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              ref={btnRef}
              onClick={() => setOpen((s) => !s)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="p-2 rounded-md inline-flex items-center justify-center hover:bg-gray-100"
            >
              {open ? (
                // Close icon
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
                     viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                // Menu icon
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
                     viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu (absolute so it doesn't push content) */}
      <div
        ref={menuRef}
        className="md:hidden absolute top-16 left-0 w-full bg-white shadow-lg opacity-0 -translate-y-2 pointer-events-none"
      >
        <div className="px-4 pt-4 pb-6 border-t">
          <div className="flex flex-col space-y-3">
            <Link href="/" onClick={() => setOpen(false)} className="block text-base font-medium">Home</Link>
            <Link href="/products" onClick={() => setOpen(false)} className="block text-base font-medium">Collection</Link>
            <Link href="/about" onClick={() => setOpen(false)} className="block text-base font-medium">About</Link>
            <Link href="/contact" onClick={() => setOpen(false)} className="block text-base font-medium">Contact</Link>
            <Link href="/cart" onClick={() => setOpen(false)} className="block text-base font-medium">Cart</Link>
            <button
              onClick={() => { setOpen(false); alert("Demo: open login"); }}
              className="mt-2 w-full text-center px-4 py-2 bg-amber-600 text-white rounded-md"
            >
              Sign in
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
