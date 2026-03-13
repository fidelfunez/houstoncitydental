"use client";

import Link from "next/link";
import Image from "next/image";
import { SITE, NAV_LINKS } from "@/lib/constants";

/** Sticky navbar with blur backdrop, logo, nav links, and CTA */
export function Navbar() {
  return (
    <header
      className="sticky top-0 z-50 border-b border-dark/5 bg-background/80 backdrop-blur-md"
      role="banner"
    >
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 transition opacity-90 hover:opacity-100"
          aria-label={`${SITE.name} - Home`}
        >
          <Image
            src="/logo.png"
            alt=""
            width={40}
            height={40}
            className="h-9 w-9 object-contain sm:h-10 sm:w-10"
          />
          <span className="font-display text-lg font-bold uppercase tracking-tight sm:text-xl">
            <span className="text-primary">Houston City</span>{" "}
            <span className="text-accent">Dental</span>
          </span>
        </Link>

        {/* Nav links - hidden on mobile */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-dark/80 transition hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <Link
          href="#contact"
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-primary/90 hover:shadow-lg"
        >
          Book Appointment
        </Link>
      </nav>
    </header>
  );
}
