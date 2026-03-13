"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { FEATURES, TESTIMONIAL } from "@/lib/constants";

/** Why Choose Us - 2-column: features list + testimonial card */
export function WhyUs() {
  return (
    <section
      id="about"
      className="bg-background py-16 sm:py-20 md:py-24"
      aria-labelledby="whyus-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.h2
          id="whyus-heading"
          className="mb-12 text-center font-display text-3xl font-bold text-dark sm:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Why Choose Us
        </motion.h2>

        <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
          {/* Left: Features list */}
          <motion.ul
            className="space-y-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {FEATURES.map((feature) => (
              <li
                key={feature.text}
                className="flex items-center gap-3 text-dark/80"
              >
                <span className="text-xl" aria-hidden>
                  {feature.icon}
                </span>
                <span className="text-base sm:text-lg">{feature.text}</span>
              </li>
            ))}
          </motion.ul>

          {/* Right: Testimonial card - Google review style */}
          <motion.div
            className="rounded-2xl border border-dark/10 bg-white p-6 shadow-lg sm:p-8"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-4 flex gap-1" aria-hidden>
              {[...Array(TESTIMONIAL.rating)].map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-accent text-accent"
                  aria-hidden
                />
              ))}
            </div>
            <blockquote className="mb-6 text-lg italic text-dark/90">
              &ldquo;{TESTIMONIAL.quote}&rdquo;
            </blockquote>
            <div className="flex items-center justify-between">
              <cite className="not-italic font-semibold text-dark">
                {TESTIMONIAL.author}
              </cite>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                Google Review
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
