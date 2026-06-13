"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Practice Areas", href: "/practice-areas" },
    { name: "Attorneys", href: "/attorneys" },
    { name: "Our Heritage", href: "/#about" },
    { name: "Insights", href: "/#insights" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 h-20 flex items-center transition-all duration-300 ${
        scrolled
          ? "bg-surface/95 border-b border-outline-variant shadow-md backdrop-blur-md"
          : "bg-surface/80 border-b border-outline-variant/30 shadow-sm backdrop-blur-md"
      }`}
    >
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <Link
          href="/"
          className="font-headline-md text-headline-md uppercase tracking-widest text-primary hover:opacity-85 transition-opacity"
        >
          Vanguard &amp; Co.
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-gutter">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`font-label-lg text-label-lg transition-all duration-300 pb-1 ${
                  isActive
                    ? "text-primary border-b-2 border-secondary font-bold"
                    : "text-on-surface-variant hover:text-primary border-b-2 border-transparent"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:block">
          <Link href="/contact">
            <button className="bg-primary text-on-primary px-6 py-3 font-label-lg text-label-lg uppercase tracking-wider transition-all hover:bg-secondary cursor-pointer">
              Request Consultation
            </button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex items-center justify-center p-2 text-primary focus:outline-none cursor-pointer"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-3xl">
            {mobileMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-surface border-b border-outline-variant/80 shadow-lg py-6 px-6 z-40 transition-all duration-300">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-label-lg text-label-lg transition-all duration-300 ${
                    isActive
                      ? "text-secondary font-bold"
                      : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
              <button className="w-full bg-primary text-on-primary py-3 font-label-lg text-label-lg uppercase tracking-wider transition-all hover:bg-secondary cursor-pointer">
                Request Consultation
              </button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
