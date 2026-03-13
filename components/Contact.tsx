"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";
import { SITE, SERVICE_OPTIONS } from "@/lib/constants";

/** Contact form + info block - Formspree placeholder */
export function Contact() {
  return (
    <section
      id="contact"
      className="bg-light py-16 sm:py-20 md:py-24"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.h2
          id="contact-heading"
          className="mb-2 text-center font-display text-3xl font-bold text-dark sm:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Ready for a Healthier Smile?
        </motion.h2>
        <motion.p
          className="mb-12 text-center text-dark/70"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Book your appointment today — new patients welcome, same-week
          availability.
        </motion.p>

        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          {/* Form */}
          <motion.form
            action={SITE.formAction}
            method="POST"
            className="space-y-4 rounded-xl bg-white p-6 shadow-md sm:p-8"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium text-dark">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full rounded-lg border border-dark/20 px-4 py-2.5 text-dark focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="phone" className="mb-1 block text-sm font-medium text-dark">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  className="w-full rounded-lg border border-dark/20 px-4 py-2.5 text-dark focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium text-dark">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full rounded-lg border border-dark/20 px-4 py-2.5 text-dark focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
            <div>
              <label htmlFor="service" className="mb-1 block text-sm font-medium text-dark">
                Service
              </label>
              <select
                id="service"
                name="service"
                className="w-full rounded-lg border border-dark/20 px-4 py-2.5 text-dark focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="date" className="mb-1 block text-sm font-medium text-dark">
                Preferred Date
              </label>
              <input
                type="date"
                id="date"
                name="date"
                className="w-full rounded-lg border border-dark/20 px-4 py-2.5 text-dark focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-medium text-dark">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                className="w-full rounded-lg border border-dark/20 px-4 py-2.5 text-dark focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-white shadow-lg transition hover:bg-primary/90"
            >
              Book Appointment
            </button>
          </motion.form>

          {/* Contact info + map placeholder */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="rounded-xl bg-white p-6 shadow-md sm:p-8">
              <h3 className="mb-4 font-display text-xl font-bold text-dark">
                Contact Info
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-dark/80">{SITE.addressFull}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-primary" />
                  <a
                    href={SITE.phoneHref}
                    className="text-dark/80 hover:text-primary transition"
                  >
                    {SITE.phone}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-dark/80">{SITE.hours}</span>
                </div>
              </div>
            </div>

            {/* Google Maps placeholder */}
            <div
              className="flex h-48 items-center justify-center rounded-xl border-2 border-dashed border-dark/20 bg-dark/5"
              aria-hidden
            >
              <div className="flex flex-col items-center gap-2 text-dark/50">
                <MapPin className="h-10 w-10" />
                <span className="text-sm">Map placeholder</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
