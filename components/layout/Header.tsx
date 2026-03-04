"use client";

import { useState } from "react";
import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4 md:py-6">
      <div className="flex items-center justify-between">
        <div className="flex-shrink-0">
          <Link href="/" className="block">
            <span className="font-display text-sm md:text-base tracking-tight">
              FOLLOW. ART
            </span>
            <p className="text-[10px] md:text-xs opacity-80">{SITE.tagline}</p>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-body hover:opacity-70 transition-opacity"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link href="/signin" className="text-sm font-body hover:opacity-70 transition-opacity">
            Login
          </Link>
          <Link href="/signup" className="text-sm font-body hover:opacity-70 transition-opacity">
            Join
          </Link>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
        </button>
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
