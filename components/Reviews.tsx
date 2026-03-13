"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { SITE, REVIEWS } from "@/lib/constants";

/** Single review card - 5 stars, quote, author, Google badge */
function ReviewCard({
  review,
  index,
}: {
  review: (typeof REVIEWS)[0];
  index: number;
}) {
  return (
    <motion.article
      className="flex min-w-[300px] max-w-[320px] flex-shrink-0 flex-col rounded-xl bg-white p-6 shadow-md sm:min-w-[320px]"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <div className="mb-3 flex gap-0.5" aria-hidden>
        {[...Array(review.rating)].map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-accent text-accent" />
        ))}
      </div>
      <p className="mb-4 flex-1 text-sm text-dark/80 line-clamp-4">
        &ldquo;{review.quote}&rdquo;
      </p>
      <div className="flex items-center justify-between">
        <span className="font-medium text-dark">{review.author}</span>
        <span className="text-xs text-primary">Google Review</span>
      </div>
    </motion.article>
  );
}

/** Horizontally scrollable reviews - teal background section */
export function Reviews() {
  return (
    <section
      id="reviews"
      className="bg-primary py-16 sm:py-20 md:py-24"
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.h2
          id="reviews-heading"
          className="mb-2 text-center font-display text-3xl font-bold text-white sm:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          What Houston Patients Are Saying
        </motion.h2>
        <motion.p
          className="mb-10 text-center text-white/80"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {SITE.reviews.count} reviews · {SITE.reviews.rating} average rating on
          Google
        </motion.p>

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-thin md:grid md:grid-cols-3 md:overflow-visible md:pb-0 lg:grid-cols-5">
          {REVIEWS.map((review, index) => (
            <ReviewCard key={review.author} review={review} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
