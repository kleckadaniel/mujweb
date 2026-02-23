"use client";

import { useEffect, useState } from "react";
import { nav } from "@/data/content";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F9F8F5]/95 backdrop-blur-sm border-b border-[#E2DFD9] shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#"
            className="font-display text-lg font-semibold tracking-tight text-[#141414] hover:opacity-70 transition-opacity"
          >
            DK
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#6B6860] hover:text-[#141414] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <a
              href={nav.cta.href}
              className="inline-flex items-center px-5 py-2.5 bg-[#141414] text-white text-sm font-medium rounded-full hover:bg-[#2D2D2D] transition-colors duration-200"
            >
              {nav.cta.label}
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 -mr-2"
            aria-label="Otevřít menu"
          >
            <span
              className={`block w-6 h-0.5 bg-[#141414] transition-transform duration-200 ${
                menuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-[#141414] transition-opacity duration-200 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-[#141414] transition-transform duration-200 ${
                menuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="bg-[#F9F8F5] border-t border-[#E2DFD9] px-6 py-6 flex flex-col gap-4">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="text-base text-[#6B6860] hover:text-[#141414] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={nav.cta.href}
            onClick={handleNavClick}
            className="mt-2 inline-flex items-center justify-center px-5 py-3 bg-[#141414] text-white text-sm font-medium rounded-full"
          >
            {nav.cta.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
