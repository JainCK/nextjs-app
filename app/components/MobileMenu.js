"use client";

import { useState, useEffect } from "react";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Hamburger button — visible only on mobile */}
      <button
        id="mobile-menu-toggle"
        className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] z-[60]"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
      >
        <span
          className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
            isOpen ? "rotate-45 translate-y-[7px]" : ""
          }`}
        />
        <span
          className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
            isOpen ? "opacity-0" : ""
          }`}
        />
        <span
          className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
            isOpen ? "-rotate-45 -translate-y-[7px]" : ""
          }`}
        />
      </button>

      {/* Full-screen overlay menu */}
      <div
        className={`fixed inset-0 bg-background/98 z-50 flex flex-col items-center justify-center transition-all duration-300 md:hidden ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Scanline overlay for atmosphere */}
        <div className="absolute inset-0 scanlines pointer-events-none opacity-20" />

        {/* Status bar */}
        <div className="absolute top-24 left-5 flex items-center gap-2 text-digital-red font-code-sm text-code-sm uppercase">
          <span className="w-2 h-2 rounded-full bg-digital-red animate-pulse" />
          <span>[NAV_INTERFACE: ACTIVE]</span>
        </div>

        <nav className="flex flex-col items-center gap-6 relative z-10">
          {[
            { label: "Home", active: true },
            { label: "AISOC", active: false },
            { label: "Integrations", active: false },
            { label: "Pricing", active: false },
            { label: "About Us", active: false },
          ].map((item) => (
            <a
              key={item.label}
              href="#"
              onClick={() => setIsOpen(false)}
              className={`font-headline-lg text-[32px] uppercase tracking-wider transition-colors duration-300 ${
                item.active
                  ? "text-digital-red"
                  : "text-secondary hover:text-digital-red"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA button */}
        <a
          href="#"
          onClick={() => setIsOpen(false)}
          className="mt-10 bg-digital-red text-white font-headline-md px-8 py-4 uppercase hover:bg-white hover:text-digital-red transition-colors duration-300 btn-pulse relative z-10"
        >
          REQUEST A QUOTE
        </a>

        {/* Decorative bottom element */}
        <div className="absolute bottom-8 font-code-sm text-code-sm text-terminal-gray uppercase">
          © 2024 AISOC.CLOUD
        </div>
      </div>
    </>
  );
}
