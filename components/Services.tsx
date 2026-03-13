"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";

/** Service card with icon, title, description - hover lift + teal glow */
function ServiceCard({
  service,
  index,
}: {
  service: (typeof SERVICES)[0];
  index: number;
}) {
  return (
    <motion.article
      className="group relative rounded-xl border-t-4 border-primary bg-white p-6 shadow-sm transition-shadow hover:shadow-lg hover:shadow-primary/10"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
    >
      <span className="mb-3 block text-3xl" aria-hidden>
        {service.icon}
      </span>
      <h3 className="mb-2 font-display text-xl font-bold text-dark">
        {service.title}
      </h3>
      <p className="text-sm text-dark/70">{service.description}</p>
    </motion.article>
  );
}

/** Services grid - 6 cards in 3x2 layout */
export function Services() {
  return (
    <section
      id="services"
      className="bg-light py-16 sm:py-20 md:py-24"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.h2
          id="services-heading"
          className="mb-4 text-center font-display text-3xl font-bold text-dark sm:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Everything Your Smile Needs, Under One Roof
        </motion.h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
