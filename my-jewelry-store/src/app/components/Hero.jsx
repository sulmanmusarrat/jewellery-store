"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const sparkleRef = useRef(null);
  const bgRefs = useRef([]); // to hold refs of background images
  const bgContainerRef = useRef(null);

  // Background images URLs
  const bgImages = [
    "/product1.jpg",
    "/product2.jpg",
    "/product3.jpg",
    "/product4.jpg",
  ];

  useEffect(() => {
    // Animate title characters
    const title = titleRef.current;
    const chars = title.innerText.split("");
    title.innerHTML = chars
      .map((c) => `<span class="inline-block">${c}</span>`)
      .join("");

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(title.querySelectorAll("span"), {
      y: 60,
      opacity: 0,
      rotateX: 90,
      stagger: 0.04,
      duration: 1.1,
    })
      .from(subtitleRef.current, { y: 30, opacity: 0, duration: 0.8 }, "-=0.7");

    // Parallax scroll effect on background container
    gsap.to(bgContainerRef.current, {
      yPercent: 10,
      scrollTrigger: {
        trigger: bgContainerRef.current,
        start: "top bottom",
        scrub: true,
      },
    });

    // Sparkle animation loop (rotation + pulse)
    gsap.to(sparkleRef.current, {
      scale: 1.3,
      opacity: 0.9,
      repeat: -1,
      yoyo: true,
      duration: 1.5,
      ease: "sine.inOut",
    });

    // Background slideshow timeline
    const bgTl = gsap.timeline({ repeat: -1, defaults: { duration: 2, ease: "power1.inOut" } });

    bgRefs.current.forEach((img, i) => {
      // Set initial opacity 0 except first
      gsap.set(img, { opacity: i === 0 ? 1 : 0 });
    });

    for (let i = 0; i < bgRefs.current.length; i++) {
      const nextIndex = (i + 1) % bgRefs.current.length;
      bgTl.to(bgRefs.current[i], { opacity: 0 }, `+=2`); // stay visible 2s then fade out
      bgTl.to(bgRefs.current[nextIndex], { opacity: 1 }, "<"); // fade in next at same time
    }
  }, []);

  return (
    <section className="relative h-[600px] w-full overflow-hidden">
      {/* Background images stack */}
      <div
        ref={bgContainerRef}
        className="absolute inset-0"
      >
        {bgImages.map((src, i) => (
          <img
            key={i}
            ref={(el) => (bgRefs.current[i] = el)}
            src={src}
            alt={`Background ${i + 1}`}
            className="absolute inset-0 w-full h-full object-cover brightness-40"
            loading="lazy"
            decoding="async"
            draggable={false}
            style={{ opacity: i === 0 ? 1 : 0 }}
          />
        ))}
      </div>

      {/* Dark overlay to boost text contrast */}
      {/* <div className="absolute inset-0 pointer-events-none"></div> */}

      {/* Sparkle near top right corner */}
      <div
        ref={sparkleRef}
        className="absolute top-16 right-20 w-10 h-10 bg-yellow-300 rounded-full shadow-lg filter blur-sm opacity-80"
      ></div>

      {/* Text container */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full max-w-3xl mx-auto px-6 text-center text-white">
        <h1
          ref={titleRef}
          className="text-5xl md:text-7xl font-serif  text-yellow-300 font-extrabold tracking-tight leading-tight drop-shadow-lg"
          style={{
            background:
              "linear-gradient(90deg, #facc15, #fbbf24, #f59e0b, #fbbf24, #facc15)",
            WebkitBackgroundClip: "text",
          }}
        >
          Fine Jewelry
        </h1>
        <p
          ref={subtitleRef}
          className="mt-4 max-w-xl text-lg md:text-xl font-medium drop-shadow-md"
        >
          Handcrafted pieces with timeless elegance.
        </p>
      </div>
    </section>
  );
}
