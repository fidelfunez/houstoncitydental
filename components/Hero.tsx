"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Check, MapPin, Clock } from "lucide-react";
import { SITE } from "@/lib/constants";

/** Abstract dental illustration using CSS shapes and gradients - no stock photos */
function HeroIllustration() {
  return (
    <div className="relative h-64 w-full sm:h-80 md:h-96" aria-hidden>
      {/* Soft teal radial gradient background */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10" />
      {/* Abstract tooth/dental chair shape - geometric */}
      <div className="absolute bottom-0 right-0 flex h-full w-full items-end justify-end">
        <div className="relative h-48 w-48 sm:h-56 sm:w-56 md:h-64 md:w-64">
          {/* Main rounded shape suggesting a tooth */}
          <div className="absolute inset-0 rounded-[40%] bg-gradient-to-br from-primary/30 to-primary/10" />
          {/* Overlay circles for depth */}
          <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-accent/20 blur-xl" />
          <div className="absolute bottom-8 left-4 h-16 w-16 rounded-full border-2 border-primary/30" />
          <div className="absolute right-8 top-8 h-8 w-8 rounded-full bg-accent/40" />
        </div>
      </div>
    </div>
  );
}

/** Hero section with headline, CTAs, trust badges, and abstract illustration */
export function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-background py-16 sm:py-20 md:py-24"
      aria-labelledby="hero-heading"
    >
      {/* Soft teal radial gradient behind content */}
      <div
        className="pointer-events-none absolute -right-1/2 top-0 h-[600px] w-[600px] rounded-full bg-primary/5 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          {/* Left: Copy + CTAs */}
          <div className="space-y-8">
            <motion.h1
              id="hero-heading"
              className="font-display text-4xl font-bold leading-tight text-dark sm:text-5xl md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Your Smile Deserves the Best Care in Houston
            </motion.h1>
            <motion.p
              className="max-w-xl text-lg text-dark/70"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Trusted by 400+ Houston patients. Accepting new patients — same
              week appointments available.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col gap-4 sm:flex-row sm:items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-white shadow-lg transition hover:bg-primary/90 hover:shadow-xl"
              >
                Book Your Appointment
              </Link>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center justify-center rounded-full border-2 border-primary px-6 py-3.5 text-base font-semibold text-primary transition hover:bg-primary/5"
              >
                Call Us Now
              </a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              className="flex flex-wrap gap-6 text-sm text-dark/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <span className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-accent text-accent" />
                {SITE.reviews.rating}/5 Stars ({SITE.reviews.count} Reviews)
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-primary" />
                Accepting New Patients
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-primary" />
                Houston, TX
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-primary" />
                Same-Week Appointments
              </span>
            </motion.div>
          </div>

          {/* Right: Illustration */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <HeroIllustration />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
