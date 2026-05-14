"use client";

import { useEffect, useRef } from "react";

/**
 * Hook that applies scroll-based reveal animations using Intersection Observer.
 * Elements with .reveal, .reveal-left, .reveal-right, .stagger-children
 * will get the .revealed class when they enter the viewport.
 */
export function useScrollReveal() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current || document;
    const elements = container.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right, .stagger-children"
    );

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target); // Only animate once
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return containerRef;
}
