"use client";

import Link from "next/link";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant w-full py-section-padding mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        {/* Info Column */}
        <div className="md:col-span-4 space-y-6">
          <div className="font-headline-sm text-headline-sm text-primary">
            Vanguard &amp; Co.
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xs leading-relaxed">
            Providing sophisticated legal counsel for a complex world. Committed to the highest standards of integrity and intellectual rigor since 1952.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary hover:bg-surface-container-low transition-all"
              aria-label="LinkedIn"
            >
              <span className="material-symbols-outlined text-lg">public</span>
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary hover:bg-surface-container-low transition-all"
              aria-label="Twitter"
            >
              <span className="material-symbols-outlined text-lg">share</span>
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary hover:bg-surface-container-low transition-all"
              aria-label="Contact"
            >
              <span className="material-symbols-outlined text-lg">groups</span>
            </a>
          </div>
        </div>

        {/* Firm Links Column */}
        <div className="md:col-span-2">
          <h4 className="font-label-lg text-label-lg text-primary uppercase tracking-widest mb-8">
            Firm
          </h4>
          <ul className="space-y-4">
            <li>
              <Link href="/#about" className="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors">
                Our Story
              </Link>
            </li>
            <li>
              <Link href="/attorneys" className="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors">
                Attorneys
              </Link>
            </li>
            <li>
              <Link href="/#careers" className="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors">
                Careers
              </Link>
            </li>
            <li>
              <Link href="/contact" className="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors">
                Offices
              </Link>
            </li>
          </ul>
        </div>

        {/* Practices Column */}
        <div className="md:col-span-2">
          <h4 className="font-label-lg text-label-lg text-primary uppercase tracking-widest mb-8">
            Practices
          </h4>
          <ul className="space-y-4">
            <li>
              <Link href="/practice-areas" className="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors">
                Corporate Law
              </Link>
            </li>
            <li>
              <Link href="/practice-areas" className="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors">
                Litigation
              </Link>
            </li>
            <li>
              <Link href="/practice-areas" className="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors">
                Real Estate
              </Link>
            </li>
            <li>
              <Link href="/practice-areas" className="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors">
                Private Wealth
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="md:col-span-4">
          <h4 className="font-label-lg text-label-lg text-primary uppercase tracking-widest mb-8">
            Newsletter
          </h4>
          <p className="font-body-md text-body-md text-on-surface-variant mb-6">
            Receive our latest legal insights and firm updates monthly.
          </p>
          {subscribed ? (
            <div className="py-2 text-secondary font-label-lg text-label-lg uppercase tracking-wide transition-all">
              ✓ Thank you for subscribing.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                className="flex-1 bg-transparent border-b border-outline-variant py-2 focus:border-secondary focus:ring-0 outline-none transition-colors font-body-md text-body-md"
                placeholder="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button
                className="font-label-lg text-label-lg text-primary uppercase tracking-widest hover:text-secondary transition-colors cursor-pointer"
                type="submit"
              >
                Join
              </button>
            </form>
          )}
        </div>

        {/* Bottom Copyright Area */}
        <div className="md:col-span-12 mt-16 pt-8 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-label-md text-label-md text-on-surface-variant text-center md:text-left">
            © {new Date().getFullYear()} Vanguard &amp; Co. LLP. Attorney Advertising. Prior results do not guarantee a similar outcome.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            <a href="#" className="font-label-md text-label-md text-on-surface-variant hover:text-primary">
              Privacy Policy
            </a>
            <a href="#" className="font-label-md text-label-md text-on-surface-variant hover:text-primary">
              Legal Notice
            </a>
            <a href="#" className="font-label-md text-label-md text-on-surface-variant hover:text-primary">
              Sitemap
            </a>
            <a href="#" className="font-label-md text-label-md text-on-surface-variant hover:text-primary">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
